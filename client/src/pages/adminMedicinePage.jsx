import React, { useState, useEffect } from "react";
import Login from "../components/loginForm.jsx";
import Register from "../components/registerForm.jsx";
import Popup from "../components/popup.jsx";
import {useNavigate } from "react-router-dom";
import { addMedicine,getAllMedicine, updateMedicine, deleteMedicine } from "../api/medicineApi.jsx";
import ManagementList from "../components/managementList.jsx";
import ExpendableCard from "../components/expandableCard.jsx";

const AdminMedicinePage = () => {

    const medicineItem = (med) => (
        <ExpendableCard 
          key={med.id}
          title={med.name}
          subtitle={`Stok: ${med.stock} | Fiyat: ₺${med.price}`}
          isExpandable={false}
          actions={[
            { 
              label: "Düzenle", 
              className: "btn-edit", 
              onClick: () => {prepareEditingMedicine(true); setPopupOpen(true); setNewMed({name: med.name,price: med.price,stock: med.stock}); setEditID(med.id);}
            },
            { 
              label: "Sil", 
              className: "btn-delete", 
              onClick: () => handleDeleteMedicine(med.id),
              isLoading: deleteIsLoading
            }
          ]}
          globalLoading={deleteIsLoading}
        />
      );


    const [isPopupOpen, setPopupOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleteIsLoading, setDeleteLoading] = useState(false);
    const [error, setError] = useState("");
    const [fetched, setFetched] = useState(false);
  

    const [newMed, setNewMed] = useState({
        name: "",
        stock: "",
        price: ""
      });

    const navigate = useNavigate();
    const [medicine, setMedicine] = useState([]);

    useEffect(() => {
        const loadMedicine = async () => {
            try {
                let data = await getAllMedicine();
                setMedicine(data);
                setFetched(true);
            } catch {}
        };
        loadMedicine();
    },[navigate]);


    const handleAddMedicine = async () => {
        try {
            setLoading(true);
            const stockValue = Number(newMed.stock);
            const priceValue = Number(newMed.price);
            const regex = /^\d*(\.?\d{0,2})$/;
            if(!newMed.name.trim()) {
              setError("İlaç ismi boş olamaz");
              return;
            }
            else if(newMed.stock == "" || stockValue < 0 || !Number.isInteger(stockValue)){
              setError("Lütfen geçerli bir stok miktarı giriniz");
              return;
            }
            else if(newMed.price == "" || isNaN(priceValue) || priceValue <= 0 || !regex.test(newMed.price)){
              setError("Lütfen geçerli bir fiyat miktarı giriniz");
              return;
            }
            const result = await addMedicine(newMed);
            setMedicine(p => [...p, result.medicine]);
            setNewMed({ name: "", stock: "", price: "" });
            closePopup();
        } catch (err) {
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    };

     const handleEditMedicine = async () => {
        try {
            setLoading(true);
            const stockValue = Number(newMed.stock);
            const priceValue = Number(newMed.price);
            const regex = /^\d*(\.?\d{0,2})$/;
            if(!newMed.name.trim()) {
              setError("İlaç ismi boş olamaz");
              return;
            }
            else if(newMed.stock == "" || stockValue < 0 || !Number.isInteger(stockValue)){
              setError("Lütfen geçerli bir stok miktarı giriniz");
              return;
            }
            else if(newMed.price == "" || isNaN(priceValue) || priceValue <= 0 || !regex.test(newMed.price)){
              setError("Lütfen geçerli bir fiyat miktarı giriniz");
              return;
            }
            const result = await updateMedicine(editID,newMed);
                
            setMedicine(p => 
              p.map(item => 
              item.id == editID ?result.medicine : item
            ));
            setNewMed({ name: "", stock: "", price: "" });
            closePopup();
        } catch (err) {
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    };

    const handleDeleteMedicine = async (id) => {
        try{
            setDeleteLoading(true);
            await deleteMedicine(id);
            setMedicine(prev => prev.filter(p => p.id != id));
        }
        finally{
            setDeleteLoading(false);
        }
    }


    const [editingMed, setEditingMed] = useState(null);
    const [popupText, setPopupText] = useState("Yeni İlaç Ekle");
    const [editID, setEditID] = useState(null);

    const prepareEditingMedicine = (bool) => {
      setEditingMed(bool);
      setPopupText(bool ? "İlaç Düzenle":"Yeni İlaç Ekle");
    }

    const closePopup = () => {
      setNewMed({ name: "", stock: "", price: "" });
      setPopupOpen(false); setError(""); prepareEditingMedicine(false);
    }




  return (
      <div>
        <Popup 
            title={popupText}
            isOpen={isPopupOpen} 
            onClose={() => {closePopup();}}
            onConfirm={() => {if(editingMed){handleEditMedicine()}else{handleAddMedicine()}}}
            isLoading={loading}
        >
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="input-group">
          <label>İlaç Adı</label>
          <input 
            type="text" 
            value={newMed.name} 
            maxLength={100}
            onChange={(e) => setNewMed({...newMed, name: e.target.value})} 
          />
        </div>
        <div className="input-group">
          <label>Stok Adedi</label>
          <input 
            type="number" 
            value={newMed.stock} 
            onChange={(e) => setNewMed({...newMed, stock: e.target.value})} 
          />
        </div>
        <div className="input-group">
          <label>Birim Fiyat</label>
          <input 
            type="number" 
            value={newMed.price}
            onChange={(e) => setNewMed({...newMed, price: e.target.value})} 
          />
        </div>
      </Popup>
        <ManagementList
            title="İlaçlar"
            addText="İlaç Ekle"
            doHaveAdd={true}
            items={medicine}
            onAdd={() => setPopupOpen(true)}
            renderItem={medicineItem}
            emptyMessage="Kayıtlı ilaç yok..."
            fetched= {fetched}
            hasSearch= {true}
            getName={ (item) => item.name}
        />
      </div>
  );
};

export default AdminMedicinePage;
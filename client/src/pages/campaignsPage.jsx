import React, {useState, useEffect} from "react";
import ManagementList from "../components/managementList.jsx";
import ExpendableCard from "../components/expandableCard.jsx";
import Popup from "../components/popup.jsx";
import {getAllMedicine} from "../api/medicineApi.jsx";
import {getAllCampaigns, addCampaign, deleteCampaign} from "../api/campaignApi.jsx";

const CampaignPage = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [medicines, setMedicines] = useState([]);
    const [isPopupOpen, setPopupOpen] = useState(false);
    const [addLoading, setAddLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);


    const [newCamp, setNewCamp] = useState({
        title: "",
        discountRate: "",
        startDate: "",
        endDate: "",
        selectedMedicineIds: []
    });

    useEffect(() => {
        const loadData = async () => {
            try{
                const campData = await getAllCampaigns();
                const medData = await getAllMedicine();
                setCampaigns(campData);
                setMedicines(medData);
                setFetched(true);
            }catch (err) {
                setError(err.message);
            }
        };
        loadData();
    }, []);

    const handleToggleMedicine = (id) => {
        const currentList = newCamp.selectedMedicineIds;
        let updatedList;
        if (currentList.includes(id)){
            updatedList = currentList.filter(item => item != id);
        }else {
            updatedList = [...currentList, id];
        }
        setNewCamp({...newCamp,selectedMedicineIds: updatedList});
    };

    const handleAddCampaign = async () => {
        if (!newCamp.startDate || !newCamp.endDate || newCamp.selectedMedicineIds.length == 0) {
            setError("Lütfen tüm alanları doldurun ve en az bir ilaç seçin.");
            return;
        }
        let now = new Date();
        now.setHours(0, 0, 0, 0);

        const start = new Date(newCamp.startDate);
        const end = new Date(newCamp.endDate);
        if (start < now) {
            setError("Başlangıç tarihi bugünden önce olamaz.");
            return;
        }
        if (end <=start) {
            setError("Bitiş tarihi, başlangıç tarihinden sonra olmalıdır.");
            return;
        }

        const discount = parseFloat(newCamp.discountRate);

        if(isNaN(discount) || discount < 0 || discount > 100){
            setError("İndirim 0-100% arasında olmalı");
            return;
        }

        try {
            setAddLoading(true);
            const result = await addCampaign(newCamp);
            setCampaigns(p => [result.campaign, ...p]);
            setNewCamp({ title: "", discountRate: "", startDate: "", endDate: "", selectedMedicineIds: []});
            setPopupOpen(false);
        } catch (err) {
            setError(err.message);
        } finally {
            setAddLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            setDeleteLoading(true);
            await deleteCampaign(id);
            setCampaigns(prev => prev.filter(p => p.id != id));

        } catch{} 
        finally {
            setDeleteLoading(false);
        }
    }

    const [error, setError] = useState("");
    const [fetched, setFetched] = useState(false);

    const campaignItem = (camp) => (
        <ExpendableCard
        key={camp.id}
        title={camp.title}
        subtitle={`%${camp.discountRate} İndirim | ${new Date(camp.startDate).toLocaleDateString("TR-tr",{dateStyle:"long"})} - ${new Date(camp.endDate).toLocaleDateString("TR-tr",{dateStyle:"long"})}`}
        isExpandable={true}
        
        details={[
        {label: "Kampanyaya dahil ilaçlar",
        value: camp.medicines.map(m => m.medicine.name).join(", ")}
        ]}
        actions={[
            {
                label: "Sil",
                className: "btn-delete",
                onClick: () => handleDelete(camp.id),
                isLoading: deleteLoading
            }
        ]}/>
    );

return (
    <div>
    <Popup
        title="Yeni Kampanya Ekle"
        isOpen={isPopupOpen}
        onClose={() => setPopupOpen(false)}
        onConfirm={handleAddCampaign}
        isLoading={addLoading}
    >
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="input-group">
            <label>Kampanya İsmi</label>
            <input type="text" 
                value={newCamp.title} 
                onChange={e => setNewCamp({...newCamp, title: e.target.value})} 
                maxLength={100}
            />
        </div>
        <div className="input-group">
        <label>İndirim Oranı (%)</label>
        <input type="number" 
            value={newCamp.discountRate} 
            onChange={e => setNewCamp({...newCamp, discountRate: e.target.value})}
        />
        </div>
        <div className="input-row">
        <div className="input-group">
            <label>Başlangıç</label>
            <input type="date"
                value={newCamp.startDate} 
                onChange={e => setNewCamp({...newCamp, startDate: e.target.value})}
            />
        </div>
        <div className="input-group">
            <label>Bitiş</label>
            <input type="date" 
                value={newCamp.endDate} 
                onChange={e => setNewCamp({...newCamp, endDate: e.target.value})} 
            />
        </div>
        </div>
        <div className="select-list">
            <label className="list-label">İlaçlar:</label>
                <div className="scroll-list">
                    {medicines.map(med => (
                        <label 
                            key={med.id} 
                            className={newCamp.selectedMedicineIds.includes(med.id) ? "checkbox-item selected" : "checkbox-item"}>
                            <input 
                                type="checkbox" 
                                checked={newCamp.selectedMedicineIds.includes(med.id)} 
                                onChange={() => handleToggleMedicine(med.id)} 
                            />
                            <span>{med.name}</span>
                        </label>
                    ))}
            </div>
        </div>
    </Popup>

    <ManagementList
        title="Kampanyalar"
        doHaveAdd={true}
        addText="Kampanya Oluştur"
        items={campaigns}
        renderItem={campaignItem}
        onAdd={() => setPopupOpen(true)}
        emptyMessage="Kayıtlı kampanya yok..."
        fetched= {fetched}
        hasSearch= {true}
        getName={(e) => e.title}
    />
    </div>
);
};

export default CampaignPage;
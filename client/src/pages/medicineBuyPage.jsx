import React, { useEffect, useState } from "react";
import ManagementList from "../components/managementList.jsx";
import ExpendableCard from "../components/expandableCard.jsx";
import Popup from "../components/popup.jsx";
import { useCart } from "../context/cartContext.jsx";
import { getAllMedicine } from "../api/medicineApi.jsx";
import "./medicineBuyPage.css"
import { searchFunc } from "../utils/search.jsx";


const PharmacyMedicinePage = () => {
    const [medicines, setMedicine] = useState([]);
    const [isPopupOpen, setPopupOpen] = useState(false);
    const [isLoading,setLoading] = useState(false);
    const [error, setError] = useState("");

    const [buyAmount, setBuyAmount] = useState("");
    const [selectedMed, setSelectedMed] = useState(null);

    const {setToCart, getItemQuantity} = useCart();

    const [fetched, setFetched] = useState(false);


    useEffect(() => {
         const loadMedicine = async () => {
                try {
                    let data = await getAllMedicine();
                    setMedicine(data);
                    setFetched(true);
                } catch(err) {alert(err)}
            };
        loadMedicine();
    }, []);

    const closePopup = () => {
        setPopupOpen(false);
        setBuyAmount("");
    }

    const openPopup = (med) => {
        setError("");
        setSelectedMed(med);
        setPopupOpen(true);
    }


    const getEffectivePrice = (medicine) => {
        const now = new Date();
        const activeCampaigns = medicine.campaigns
            ?.map(cm => cm.campaign)
            .filter(c => {if (!c) return false;
            const start = new Date(c.startDate);
            const end = new Date(c.endDate);
            start.setHours(0, 0, 0, 0);
            end.setHours(23, 59, 59, 999);
            return start <= now && end >= now;
        });

        if (!activeCampaigns || activeCampaigns.length == 0) {
            return { isDiscounted: false, finalPrice: medicine.price, discountRate: 0 };
        }
        let totalDiscount = 0;
        activeCampaigns.forEach(element => {
            const currentRate = Number(element.discountRate);
            if(totalDiscount == 0) totalDiscount = currentRate;
            else totalDiscount += (currentRate*(1 - totalDiscount/100));
        });
        const finalPrice = Number(medicine.price) * (1 - totalDiscount/100);

        return { 
            isDiscounted: true, 
            finalPrice: ((finalPrice*100)/100).toFixed(2), 
            discountRate: totalDiscount
        };
    };


    const handleAddCart = () => {
        const amount = Number(buyAmount);
        const currentInCart = getItemQuantity(selectedMed.id);
        if (!amount || amount <= 0 || !Number.isInteger(amount)) {
            setError("Lütfen geçerli bir miktar giriniz.");
            return;
        }

        const promo = getEffectivePrice(selectedMed);
        if (buyAmount <= selectedMed.stock) {
            setToCart({ 
                ...selectedMed,
                price: promo.finalPrice,
                quantity: amount 
            });
            closePopup();
        } else {
            setError("Stok yetersiz.");
        }
    };

    const medicineItem = (med,isPromo) => {
        const amountInCart = getItemQuantity(med.id);
        const isAvailable = med.stock > 0;
        const isInCart = amountInCart > 0;
        const buttonLabel = isAvailable ? isInCart ? +amountInCart+"x - Adet Değiştir" : "Sepete Ekle" : "Stok Yok";
        const buttonClass = isAvailable ? "btn-edit" : "btn-disabled";

        const promo = getEffectivePrice(med);

        const subtitle = promo.isDiscounted ? (
            <div className="promo-price-container">
                <span className="promo-badge">%{promo.discountRate.toFixed(2)} İndirim</span>
                <span className="promo-old">₺{Number(med.price).toFixed(2)}</span>
                <span className="promo-new">₺{promo.finalPrice}</span>
                <span className="promo-stock">| Stok: {med.stock}</span>
            </div>
        ) : (
            `Fiyat: ₺${Number(med.price).toFixed(2)} | Stok: ${med.stock}`
        );

        return (
        <ExpendableCard
            key={isPromo ? `promo-${med.id}` : `reg-${med.id}`}
            title={med.name}
            subtitle={subtitle}
            isExpandable={false}
            actions={[
            { 
                label: buttonLabel,
                className: buttonClass,
                onClick: () => { openPopup(med)},
            }]}
            globalLoading={!isAvailable}

            />);
    };


    const [search,setSearch] = useState("");

    const displayMedicines = searchFunc(search,medicines,(e)=> e.name);

    let discountedMedicines = [];
    let nonDiscountedMedicines = [];

    for (const med of displayMedicines) {
        if (getEffectivePrice(med).isDiscounted) {
            discountedMedicines.push(med);
        } else {
            nonDiscountedMedicines.push(med);
        }
    }

    return (
        <div>
            <Popup 
                title={"İlaç Al"}
                isOpen={isPopupOpen} 
                onClose={() => {closePopup();}}
                onConfirm={() => {handleAddCart();}}
                isLoading={isLoading}
            >
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div className="input-group">
            <label>Miktar</label>
            <input 
                type="number" 
                value={buyAmount} 
                onChange={(e) => setBuyAmount(e.target.value)} 
            />
            </div>
        </Popup>
        <div className="management-container">
            <div className="top">
            <h2 className="section-title">İlaçlar</h2>
                </div>
            <div className="input-group">
                <input 
                    type="string" 
                    value={search} 
                    onChange={(e) => setSearch( e.target.value)} 
                />
            </div>
        </div>
        {discountedMedicines.length > 0 && (
        <div className="promo-section">
                    <ManagementList
                        title="Kampanyalı Ürünler"
                        items={discountedMedicines}
                        renderItem={(med) => medicineItem(med, true)}
                        doHaveAdd={false}
                        fetched= {fetched}
                    />
                    <div className="section-divider" />
                </div>
            )}
            {(discountedMedicines.length == 0 || nonDiscountedMedicines.length != 0) && (
            <ManagementList
                title="Kampanyasız Ürünler"
                items={nonDiscountedMedicines}
                renderItem={(med) => medicineItem(med, false)}
                doHaveAdd={false}
                emptyMessage="Şu an listelenecek ilaç bulunmuyor..."
                fetched= {fetched}
            />)}
        </div>
    );
    };


export default PharmacyMedicinePage;
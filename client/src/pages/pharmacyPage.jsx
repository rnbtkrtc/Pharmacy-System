import React, { useEffect, useState } from "react";
import {getAllAcceptedPharmacies, deletePharmacy, hardDeletePharmacy, getAllPendingPharmacies, acceptPharmacy} from "../api/pharmaciesApi.jsx"
import ExpendableCard from "../components/expandableCard.jsx"
import ManagementList from "../components/managementList.jsx";
import {useNavigate} from "react-router-dom";




const PharmacyManagement = () => {

    const [pendingPharmacies, setPending] = useState([]);
    const [acceptedPharmacies, setAccepted] = useState([]);
    
    const [isAcceptLoading, setAcceptIsLoading] = useState(false);
    const [isDeclineLoading, setDeclineIsLoading] = useState(false);
    const [isDeleteLoading, setDeleteIsLoading] = useState(false);

    const [fetched, setFetched] = useState(false);


    const navigate = useNavigate();


    useEffect(() => {
        const loadPharmacies = async () => {
            try {
                let data = await getAllAcceptedPharmacies();
                setAccepted(data);
                data = await getAllPendingPharmacies();
                setPending(data);
                setFetched(true);
            } catch{}
        };
        loadPharmacies();
    },[navigate]);


    const handleAccept = async (id) => {
        try {
            setAcceptIsLoading(true);
            await acceptPharmacy(id);
            const toMove = pendingPharmacies.find(p => p.id == id);
            
            if (toMove) {
                setPending(prev => prev.filter(p => p.id != id));
                setAccepted(prev => [...prev, toMove]);
            }
        } catch (err) {

        }
        finally{
            setAcceptIsLoading(false);
        }
    };

    
    const handleDecline = async (id) => { // reddedilen kayıdın database'de durmasına gerek yok o yüzden hard delete
        try{
            setDeclineIsLoading(true);
            await hardDeletePharmacy(id);
            const toDelete = pendingPharmacies.find(p => p.id == id);
            if (toDelete) {
                setPending(prev => prev.filter(p => p.id != id));
            }
        }
        catch{}
        finally{
            setDeclineIsLoading(false);
        }
        
    };


    const handleDelete = async (id) => {
        try{
            setDeleteIsLoading(true);
            await deletePharmacy(id);
            const toDelete = acceptedPharmacies.find(p => p.id == id);
            if (toDelete) {
                setAccepted(prev => prev.filter(p => p.id != id));
            }
        }
        catch{ 
        }
        finally{
            setDeleteIsLoading(false);
        }
    }


    const pendingPharmacyItem = (pharma) => (
        <ExpendableCard 
            title={pharma.pharmacyName}
            subtitle={`GLN: ${pharma.GLN}`}
            isExpandable={true}
            details={[
            { label:"Eczacı Adı:",value: pharma.pharmacistName },
            { label:"Telefon:", value: pharma.phone },
            { label:"Adres:", value: pharma.address },
            { label:"Hesap Oluşturma Tarihi:", value: new Date(pharma.createdAt).toLocaleDateString("TR-tr",{dateStyle:"long"})}
            ]}
            actions={[
            { 
                label: "Onayla", 
                className: "btn-accept", 
                onClick: () => handleAccept(pharma.id),
                isLoading: isAcceptLoading 
            },
            { 
                label: "Reddet", 
                className: "btn-decline", 
                onClick: () => handleDecline(pharma.id),
                isLoading: isDeclineLoading 
            }
        ]}
        />
    );

    const acceptedPharmacyItem = (pharma) => (
        <ExpendableCard 
            title={pharma.pharmacyName}
            subtitle={`GLN: ${pharma.GLN}`}
            isExpandable={true}
            details={[
            { label: "Eczacı Adı:",value: pharma.pharmacistName },
            { label: "Telefon:", value: pharma.phone },
            { label: "Adres:", value: pharma.address },
            { label: "Hesap Oluşturma Tarihi:", value: new Date(pharma.createdAt).toLocaleDateString("TR-tr",{dateStyle:"long"})}
            ]}
            actions={[
            { 
                label: "Sil", 
                className: "btn-delete", 
                onClick: () => handleDelete(pharma.id),
                isLoading: isDeleteLoading 
            }
            ]}
        />
    );

    return (
        <div>
        <ManagementList
            title="Onay Bekleyen Eczaneler"
            doHaveAdd={false}
            items={pendingPharmacies}
            renderItem={pendingPharmacyItem}
            emptyMessage="Kayıt Onayı Bekleyen eczane yok..."
            fetched= {fetched}
            hasSearch={true}
            getName={(element) => element.pharmacyName}
        />
        <ManagementList
            title="Onaylı Eczaneler"
            doHaveAdd={false}
            items={acceptedPharmacies}
            renderItem={acceptedPharmacyItem}
            emptyMessage="Kayıtlı eczane yok..."
            fetched= {fetched}
            hasSearch={true}
            getName={(element) => element.pharmacyName}
        />
        </div>
    );
};

export default PharmacyManagement;
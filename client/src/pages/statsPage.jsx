import React, {useState, useEffect} from "react";
import {getAllStats} from "../api/statsApi.jsx";
import "./statsPage.css"

const StatisticsPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAllStats();
        setStats(data);
      } catch{}
      finally {
      }
    };
    fetchStats();
  }, []);



  if (!stats) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="stats-cont">
      <h2 className="stats-title">Genel Bakış</h2>
      <div className="stats">
        <div className="stat-card">
          <span className="stat-label">Kayıtlı Eczane Sayısı</span>
          <span className="stat-value">{stats?.totalPharmacies}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">İlaç Sayısı</span>
          <span className="stat-value">{stats?.totalMedicines}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Aktif Kampanyalar</span>
          <span className="stat-value">{stats?.activeCampaigns}</span>
        </div>
      </div>
      <div className="highlights-section">
        <div className="highlight-item">
          <div>
            <span className="highlight-label">En Aktif Eczane:</span>
            <span className="highlight-name">{stats.mostActivePharmacy?.name || "Veri yok"}</span>
          </div>
        </div>
        <div className="highlight-item">
          <div>
            <span className="highlight-label">En Çok Satan İlaç:</span>
            <span className="highlight-name">{stats.mostSoldMedicine?.name || "Veri yok"}</span>
          </div>
        </div>
        <div className="highlight-item">
          <div>
            <span className="highlight-label">Toplam Kazanç:</span>
            <span className="highlight-name">{"₺" + stats.totalRev?.toFixed(2) || "Veri yok"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;
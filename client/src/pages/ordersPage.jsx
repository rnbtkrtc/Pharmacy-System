import React, { useState, useEffect } from "react";
import ManagementList from "../components/managementList.jsx";
import ExpendableCard from "../components/expandableCard.jsx";
import {getAllOrders, getOrderForUser } from "../api/orderApi.jsx";

const OrderPage = ({forAdmin}) => {
  const [orders, setOrders] = useState([]);
  const [fetched, setFetched] = useState(false);


  useEffect(() => {
    const loadOrders = async () => {
      try {
        let data;
        if(forAdmin) data = await getAllOrders();
        else data = await getOrderForUser();
        setOrders(data);
        setFetched(true);
      } catch{}
    };
    loadOrders();
  },[]);

  const orderItemRenderer = (order) => {

    return (
      <ExpendableCard
        key={order.id}
        title={`Sipariş #${order.id} - ${order.pharmacy.pharmacyName}`}
        subtitle={`Tarih: ${new Date(order.orderDate).toLocaleDateString("TR-tr",{dateStyle:"long"})}`}
        isExpandable={true}
        details={[
          {
            label: "İlaçlar:",
            value: order.items.map(item => `${item.quantity}x ${item.medicine.name}`).join(', ')
          },
          {
            label: "Toplam Fiyat:",
            value: `₺${order.items.reduce((sum, item) => sum + (Number(item.unitPrice) * item.quantity), 0).toFixed(2)}`
          }]}
      />
    );
  };

  return (
    <ManagementList
      title="Sipariş Geçmişi"
      doHaveAdd={false}
      items={orders}
      renderItem={orderItemRenderer}
      emptyMessage="Henüz bir sipariş bulunmuyor..."
      fetched= {fetched}
      hasSearch={true}
      getName={(element) => `Sipariş #${element.id} - ${element.pharmacy.pharmacyName}`}
    />
  );
};

export default OrderPage;
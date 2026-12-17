export const getSidebarContent = async (req,res) => {
    let menu;
    if(req.role == "admin"){
        menu = [ //admin
            { 
                title: "Eczaneler", 
                path: "/admin/users", 
            },
            { 
                title: "İlaçlar", 
                path: "/admin/medicine", 
            },
            { 
                title: "Siparişler", 
                path: "/admin/orders", 
            },
            { 
                title: "Kampanyalar", 
                path: "/admin/campaigns", 
            },
                        { 
                title: "İstatistikler", 
                path: "/admin/stats", 
            }
        ];
    }
    else{
        menu = [ //eczane
            { 
                title: "İlaçlar", 
                path: "/pharmacy/medicine", 
            },
            { 
                title: "Sepetim", 
                path: "/pharmacy/cart", 
            },
            { 
                title: "Siparişlerim", 
                path: "/pharmacy/orders", 
            }
        ];
    }
    return res.status(200).json(menu);
}
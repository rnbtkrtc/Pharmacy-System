export const searchFunc = (search,items,getName) => {
        const disPrio = [];
        const disSecond = [];
        items.forEach(element => {
          const itemName = getName(element);
          const lowerName = itemName.toLocaleLowerCase("tr-TR");
          const lowerSearch = search.toLocaleLowerCase("tr-TR");
          if(lowerName.startsWith(lowerSearch)){
            disPrio.push(element);
          }
          else if (lowerName.includes(lowerSearch)){
            disSecond.push(element);
          }
        });
        return [...disPrio,...disSecond]; // önce search bara yazılan şeyler çıksın, sonra içerisinde bulunduranlar
}
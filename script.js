const people = [
  { name: "Emma Johnson", img: "https://i.pinimg.com/1200x/27/e3/c8/27e3c894423aee06078af9c005156a07.jpg" },
  { name: "Olivia Brown", img: "https://i.pinimg.com/736x/10/75/f9/1075f97db225f83c310a9974f9935006.jpg" },
  { name: "Ava Williams", img: "https://i.pinimg.com/736x/e4/b9/6a/e4b96a4b283da1d3a6f6857714cb9724.jpg" },
  { name: "Liam Davis", img: "https://i.pinimg.com/736x/a4/a4/6a/a4a46a40ba41a477e4e0980a4ab84be8.jpg" },
  { name: "Noah Smith", img: "https://i.pinimg.com/736x/53/24/5b/53245b708ab5ab7e2f5db477fefa7fe0.jpg" },
  { name: "Isabella Garcia", img: "https://i.pinimg.com/1200x/bf/d8/5b/bfd85b41cd0e951df0bda5af982910de.jpg" },
  { name: "Sophia Miller", img: "https://i.pinimg.com/736x/52/c6/a4/52c6a4935e62026168692391b6b7dc46.jpg" },
  { name: "James Wilson", img: "https://i.pinimg.com/736x/01/00/b8/0100b8a2130c50146f58371f8979bb87.jpg" },
  { name: "Charlotte Thomas", img: "https://i.pinimg.com/1200x/a1/3d/7f/a13d7f2dd23616fb100e5f78f35ae1b4.jpg" },
  { name: "Benjamin Lee", img: "https://i.pinimg.com/1200x/b9/47/7a/b9477ac1ae4019c3bc6c2ee55b4b2708.jpg" },
  { name: "Amelia Clark", img: "https://i.pinimg.com/736x/c1/a2/c7/c1a2c74b859443da1047aa056207cd6c.jpg" },
  { name: "Elijah Martinez", img: "https://i.pinimg.com/1200x/ba/32/cf/ba32cf28dc691980b2c9f06695f7e01b.jpg" }
];

const letter =["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
 "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

const gallery = document.getElementById("gallery");
people.forEach(({name ,img})=>{
    const persondiv =document.createElement('div');
     persondiv.classList.add('person')

     persondiv.innerHTML =`
       <img src="${img}" alt="${name}">
         <p>${name}</p>
     `;
       gallery.appendChild(persondiv);
});

 const alphabet =document.querySelector('.charBox');

 letter.forEach((char)=>{
    const chardiv =document.createElement("div");
    chardiv.classList.add('chardiv');
    chardiv.innerHTML = `<p> ${char}</p>`;
     alphabet.appendChild(chardiv);

 })
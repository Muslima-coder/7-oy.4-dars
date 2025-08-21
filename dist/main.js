var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let elProductList = document.querySelector(".list");
let elCategoryList = document.querySelector(".category-list");
function getAll(api) {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(api);
        const data = yield res.json();
        return data;
    });
}
if (elProductList && elCategoryList) {
    elProductList.innerHTML = `<img class="scale-[1.4] mx-auto" src="./images/loading.gif" alt="loading" width="300" height="300" />`;
    // elCategoryList.innerHTML = `<img class="scale-[1.4] mx-auto" src="./images/loading.gif" alt="loading" width="300" height="300" />`;
    setTimeout(() => {
        getAll("https://dummyjson.com/products").then((res) => getProducts(res));
        getAll("https://dummyjson.com/products/categories").then((res) => getCategoryProduct(res));
    }, 1000);
}
function getProducts(list) {
    if (elProductList)
        elProductList.innerHTML = ``;
    list.products.map((item) => {
        let elItem = document.createElement("li");
        elItem.innerHTML = `
        <div class="w-[350px] text-white bg-slate-900 shadow-lg shadow-slate-200 p-2 rounded-lg overflow-hidden ">
            <img class="mb-2" src="${item.images[0]}" alt="Product img" width="350" height="200" />
            <div class="px-2 pb-2">
                <h2 class="font-bold mb-[5px] text-[22px] ">${item.title}</h2>
                <p class="font-medium line-clamp-2 mb-[5px]">${item.description}{</p>
                <div class="flex items-center justify-between">
                    <strong>${item.category}</strong>
                    <strong>${item.price}</strong>
                </div>
            </div>
        </div>
        `;
        elProductList === null || elProductList === void 0 ? void 0 : elProductList.appendChild(elItem);
    });
}
function getCategoryProduct(list) {
    if (elCategoryList)
        elCategoryList.innerHTML = ``;
    list.splice(0, 10).map((item) => {
        let elButton = document.createElement("button");
        elButton.textContent = item.name;
        elButton.classList =
            "p-2 rounded-md cursor-pointer duration-300 hover:scale-[1.1] bg-slate-600 shadow-md  shadow-slate-200 text-white font-semibold ";
        elCategoryList === null || elCategoryList === void 0 ? void 0 : elCategoryList.appendChild(elButton);
        elButton.addEventListener("click", () => {
            if (elProductList)
                elProductList.innerHTML = `<img class="scale-[1.4] mx-auto" src="./images/loading.gif" alt="loading" width="300" height="300" />`;
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then((res) => getProducts(res));
        });
    });
}
export {};
//__________________________TODO__________________________
// let elForm:Element | null = document.querySelector(".todo-form")
// let elList:Element | null = document.querySelector(".todo-list")
// interface TodoType {
//     id:number,
//     value:string
// }
// let todos:TodoType[] = []
// elForm?.addEventListener("submit", function(e){
//     e.preventDefault()
//     const form = e.target as HTMLFormElement
//     const data:TodoType = {
//         id:todos.length,
//         value:form.todo.value
//     }
//     todos.push(data)
//     renderTodo(todos, elList)
//     form.reset()   
// })
// function renderTodo(arr:TodoType[], list:Element | null){
//     if(list) list.innerHTML = ``
//     arr.forEach((item:TodoType) => {
//         let elItem = document.createElement("li")
//         elItem.classList = " text-white w-[300px] p-3 rounded-md shadow-xl shadow-slate-400 flex justify-between items-center"
//         elItem.innerHTML = `
//         <strong class="text-[17px] font-medium text-white">${item.value}</strong>
//         <div class="flex items-center gap-2">
//              <button  class="border-[#3A70E2] border-[2px] cursor-pointer text-[15px] font-medium text-[#3A70E2] sm:py-2 sm:px-4  py-1 px-2 rounded-md hover:scale-[1.04]  duration-300">Edit</button>
//               <button  class="border-[#ff4d4d] border-[2px] cursor-pointer text-[15px] font-medium text-[#ff4d4d] sm:py-2 sm:px-4  py-1 px-2 rounded-md hover:scale-[1.04] duration-300 ">Delete</button>
//         </div>
//         `
//         list?.appendChild(elItem)
//     })
// }
//# sourceMappingURL=main.js.map
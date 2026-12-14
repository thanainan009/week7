export function Product(){
   document.querySelector('#app').innerHTML = `
   <div class="min-h-screen flex flex-col justify-center items-center text-center">

      <h1 class="text-3xl font-bold mb-6">เมนูอาหาร</h1>

      <div class="bg-white shadow-lg rounded-xl p-6 w-80">

         <h2 class="text-xl font-bold">ข้าวมันไก่</h2>
         <p class="mt-2 text-slate-600">ราคา 50 บาท</p>

         <hr class="my-4">

         <h2 class="text-xl font-bold">น้ำเปล่า</h2>
         <p class="mt-2 text-slate-600">ขวดละ 10 บาท</p>

      </div>

     <a href="/product"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
    คลิก เพื่อกลับหน้าแรก!!!!
  </a>

   </div>
   `
}
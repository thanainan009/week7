export function Cart(){
document.querySelector('#app').innerHTML = `
<div class="min-h-screen  justify-center items-center text-center">

  <h1 class="text-3xl font-bold">ตะกร้า</h1>

  <p class="mt-2 text-slate-600">
    ขออภัย ณ ขณะนี้ ไม่มีตะกร้าสินค้าทีท่านเลือกไว้
  </p>
</div>
   <a href="/"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
    คลิก เพื่อกลับหน้าแรก!!!!
  </a>
`
}
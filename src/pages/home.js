export function Homepage(){
document.querySelector('#app').innerHTML = `
<div class="min-h-screen flex flex-col justify-center items-center text-center">

  <h1 class="text-3xl font-bold">หน้าแรก</h1>

  <p class="mt-2 text-slate-600">
    ยินดีต้อนรับสู่ร้าน นานวยข้าวมันไก่
  </p>

  <a href="/product"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
    คลิก เพื่อเลือกเมนู!!!!
  </a>

</div>
`
}
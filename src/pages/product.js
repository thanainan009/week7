export function Product(){
   document.querySelector('#app').innerHTML = `
   <div class="min-h-screen justify-center items-center text-center">

      <h1 class="text-3xl font-bold mb-6">เมนูอาหาร</h1>

      <div class="bg-white shadow-lg rounded-xl p-6 w-80">

        <div style="display: flex; justify-content: center; width: 100%;">

    <div style="background: white; width: 280px; padding: 20px;
                border-radius: 15px; text-align: center;">
        <h3>ข้าวมันไก่</h3>
        <p>ราคา 50 บาท</p>
        <hr>
        <h3>น้ำเปล่า</h3>
        <p>ขวดละ 10 บาท</p>
    </div>
</div>
      </div>
     <a href="/"
  class="mt-6 inline-block rounded-lg
  bg-sky-700 px-6 py-3 text-white">
    คลิก เพื่อกลับหน้าแรก!!!!
  </a>
   </div>
   `
}
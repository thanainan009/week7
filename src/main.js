import './style.css'
import { Homepage } from "./pages/home";
import { Product } from './pages/product';
import { Cart } from './pages/cart';
import { Addmin } from './pages/admin';


function render(){
  const path = window.location.pathname
  console.log(path)
 if(path=='/'){
    Homepage()
  }else if(path == '/product'){
    Product()
  }else if(path == '/cart'){
    Cart()
  }else if(path == '/admin'){
    Addmin()
  }
  else{
  document.querySelector('#app').innerHTML = '<h1>ไม่พบหน้า</h1>'
  }
}
render()
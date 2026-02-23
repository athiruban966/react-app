import logo from './logo.svg';
import './App.css';
import { General } from './component/general';
import { Route,Routes } from 'react-router-dom';
 import { About } from './component/about'; 
import { Home } from './component/home';
import { Blog } from './component/blog';
import { Dashboard } from './component/products/dashboard';
import { ProductPreviewNew } from './component/products/productpreview';

function App() {
  return (
    <div>
     <Routes>
           <Route path="/"element={<Home/>}/>
           <Route path="/about us"element={<About/>}/>
          <Route path="/blog"element={<Blog/>}/>
           <Route path="/products"element={<Dashboard/>}/>
          {/* <Route path='/general'element={<General/>}/> */}
          <Route path='/product-display/:id' element={<ProductPreviewNew />}/> 
</Routes> 
    </div>
  );
}

export default App;

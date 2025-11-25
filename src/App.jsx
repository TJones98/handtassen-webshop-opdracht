import './App.css';
import Button from './components/Button.jsx';
import Product from './components/Product.jsx';
import Tile from './components/Tile.jsx';
import bag_1 from './assets/bag_1.png';
import bag_2 from './assets/bag_2.png';
import bag_3 from './assets/bag_3.png';
import bag_4 from './assets/bag_4.png';
import brand from './assets/brand.png';
import ourStory from './assets/our_story.png';

function App() {
  return (
      <>
          <h1>Handbags & Purses</h1>
          <nav>
              <Button
                tekst="to the collection"
                isDisabled={false}
              />
              <Button
                  tekst="shop all bags"
                  isDisabled={false}
              />
              <Button
                  tekst="pre-orders"
                  isDisabled={true}
              />

            {/*<button type="button" onClick={() => {}}>*/}
            {/*  to the collection*/}
            {/*</button>*/}
            {/*<button type="button" onClick={() => {}}>*/}
            {/*    shop all bags*/}
            {/*</button>*/}
            {/*<button type="button" disabled ={true} onClick={() => {}}>*/}
            {/*    pre-orders*/}
            {/*</button>*/}
          </nav>
          <main>
              <Product
                spanText="Best seller"
                productImage={bag_1}
                AltText="pink handbag"
                description="The handy bag"
                price="€400"
              />
              <Product
                  spanText="Best seller"
                  productImage={bag_2}
                  AltText="brown handbag"
                  description="The stylish bag"
                  price="€250"
              />
              <Product
                  spanText="New collection"
                  productImage={bag_3}
                  AltText="green handbag"
                  description="The simple bag"
                  price="€300"
              />
              <Product
                  spanText="New collection"
                  productImage={bag_4}
                  AltText="green handbag"
                  description="The trendy bag"
                  price="€150"
              />

              {/*<article>*/}
              {/*    <span>Best seller</span>*/}
              {/*    <img src={bag_1} alt="pink handbag" />*/}
              {/*    <p>The handy bag</p>*/}
              {/*    <h4>€400</h4>*/}
              {/*</article>*/}
              {/*<article>*/}
              {/*    <span>Best seller</span>*/}
              {/*    <img src={bag_2} alt="brown handbag" />*/}
              {/*    <p>The stylish bag</p>*/}
              {/*    <h4>€250</h4>*/}
              {/*</article>*/}
              {/*<article>*/}
              {/*    <span>New collection</span>*/}
              {/*    <img src={bag_3} alt="green handbag" />*/}
              {/*    <p>The simple bag</p>*/}
              {/*    <h4>€300</h4>*/}
              {/*</article>*/}
              {/*<article>*/}
              {/*    <span>New collection</span>*/}
              {/*    <img src={bag_4} alt="yellow handbag" />*/}
              {/*    <p>The trendy bag</p>*/}
              {/*    <h4>€150</h4>*/}
              {/*</article>*/}
          </main>
          <footer>
              <Tile isPhotoTile={false} title="The brand">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis justo viverra, tempor velit et,
                     fermentum mauris. Sed malesuada fringilla eleifend. Mauris fringilla metus quis justo varius, id
                     condimentum ex dictum.
                  </p>
                  <p>Etiam efficitur lacus eget risus tempus pretium. Phasellus consectetur semper libero vitae viverra.
                      Pellentesque elit eros, rutrum sed semper ac, rutrum ac diam. Nulla eget augue leo.
                  </p>
              </Tile>
              <Tile
                  isPhotoTile={true}
                  image={brand}
                  alt="box with logo"
              />
              <Tile
                  isPhotoTile={true}
                  image={ourStory}
                  alt="Two women laughing and hugging"
              />
              <Tile isPhotoTile={false} title="Our story">
                  <p>Fusce aliquet turpis quis ex molestie aliquet. Nulla dictum bibendum vehicula. Phasellus a mauris
                    sit amet ipsum volutpat iaculis vitae ut ante. Cras sollicitudin ex eu nulla varius, at aliquam
                    neque accumsan!
                  </p>
              </Tile>


              {/*<section>*/}
              {/*    <h2>The brand</h2>*/}
              {/*    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis justo viverra, tempor velit et,*/}
              {/*        fermentum mauris. Sed malesuada fringilla eleifend. Mauris fringilla metus quis justo varius, id*/}
              {/*        condimentum ex dictum.*/}
              {/*    </p>*/}
              {/*    <p>*/}
              {/*        Etiam efficitur lacus eget risus tempus pretium. Phasellus consectetur semper*/}
              {/*        libero vitae viverra. Pellentesque elit eros, rutrum sed semper ac, rutrum ac diam. Nulla eget*/}
              {/*        augue leo.*/}
              {/*    </p>*/}
              {/*</section>*/}
              {/*<section>*/}
              {/*    <img src={brand} alt="opened box with logo on bottom" />*/}
              {/*</section>*/}
              {/*<section>*/}
              {/*    <img src={ourStory} alt="photo of two women hugging and laughing" />*/}
              {/*</section>*/}
              {/*<section>*/}
              {/*    <h2>Our story</h2>*/}
              {/*    <p>*/}
              {/*        Fusce aliquet turpis quis ex molestie aliquet. Nulla dictum bibendum vehicula. Phasellus a mauris*/}
              {/*        sit amet ipsum volutpat iaculis vitae ut ante. Cras sollicitudin ex eu nulla varius, at aliquam*/}
              {/*        neque accumsan!*/}
              {/*    </p>*/}
              {/*</section>*/}
          </footer>
      </>
  )
}

export default App

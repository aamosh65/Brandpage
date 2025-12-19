import icons from "/images/shops.png";
import shoe from "/images/shoe_image.png";

const Herosection = () => {
  return (
    <>
      <main className="hero">
        <div className="hero_content">
          <h1 id="main_moto">YOUR FEET DESERVE THE BEST</h1>
          <p id="content_shoe">
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES.
          </p>
          <div className="hero_btns">
            <button className="Ctabtn" id="shopnow_btn">
              Shop Now
            </button>
            <button className="Ctabtn" id="category_btn">
              Category
            </button>
          </div>

          <div className="sites">
            <p>Availabe On</p>
          </div>

          <div className="site_icons">
            <img src={icons} alt="" />
          </div>
        </div>
        <div className="hero_image">
          <img src={shoe} alt="" />
        </div>
      </main>
    </>
  );
};

export default Herosection;

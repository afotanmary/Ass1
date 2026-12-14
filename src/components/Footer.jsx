import "./css/Footer.css";
import { AiOutlineTikTok } from "react-icons/ai";
import { IoMdArrowForward } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <section className="Footer_Holder">
      <article className="First_Footer">
        <div className="Left_Footer">
          <div className="Three_Holder">
            <div className="BOB_Holder">
              <img
                src="https://boblogisticsworldwide.com/cdn/shop/files/Boblogostics.png?v=1787283099&width=320"
                alt=""
              />
            </div>
            <p>
              Bob Logistics Worldwide brings your love closer. Send flowers,
              cakes, and heartfelt gifts to the people who matter — anywhere in
              the world. Pay in Naira, know your delivery date before checkout,
              and track every step to their door.
            </p>
            <div className="Tiktok_Logo">
              <AiOutlineTikTok style={{ fontSize: "25px" }} />
            </div>
          </div>
        </div>
        <div className="Right_Footer">
          <div className="Right_Container">
            <h3>Never miss a moment</h3>

            <p>
              Join our list for gift ideas, new arrivals, and special offers.
            </p>
            <div className="Input_Holder">
              <input type="Email" placeholder="Email" />
              <div className="Icon_Container">
                <IoMdArrowForward
                  style={{ fontSize: "17px", color: "white" }}
                />
              </div>
            </div>
          </div>
        </div>
      </article>
      <article className="Second_Footer">
        <div className="Upper_Footer">
          <div className="Upper_Holder">
            <h4>SHOP</h4>
            <ul>
              <p>Home</p>
              <p>Catalogue</p>
              <p>Track Your Order</p>
            </ul>
          </div>
          <div className="Upper_Holder">
            <h4>INFORMATION</h4>
            <ul>
              <p>About Us</p>
              <p>Contact</p>
              <p>Privacy Policy</p>
            </ul>
          </div>
          <div className="Upper_Holder">
            <h4>GET IN TOUCH</h4>
            <ul>
              <p>
                <MdOutlineMailOutline style={{ color: "red" }} />
                Boblogisticsworldwide@gmail.com
              </p>
              <p>
                <IoCallOutline style={{ color: "red" }} />
                +234 808 303 3139
              </p>
            </ul>
          </div>
        </div>
        <div className="Under_Footer">
          <p>© 2026 BOB LOGISTICS WORLDWIDE . All rights reserved.</p>
        </div>
      </article>
    </section>
  );
};

export default Footer;

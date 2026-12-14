import React from "react";
import "./css/Works.css";
import { TbCurrencyNaira } from "react-icons/tb";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa6";
import { FaRegComment } from "react-icons/fa6";
import { GoGift } from "react-icons/go";
import { LuMessageSquareText } from "react-icons/lu";
import { FiTruck } from "react-icons/fi";

const Works = () => {
  return (
    <section className="works_Holder">
      <article className="works_info">
        <div className="pay_holder">
          <>
            <TbCurrencyNaira
              style={{
                color: "rgb(216, 31, 40)",
                fontSize: "20px",
                marginTop: "-5px",
              }}
            />
          </>
          Pay securely in Naira
        </div>
        <div className="pay_holder">
          <>
            <IoLocationOutline
              style={{
                color: "rgb(216, 31, 40)",
                fontSize: "20px",
                marginTop: "-5px",
              }}
            />
          </>
          Real-time tracking
        </div>
        <div className="pay_holder">
          <>
            <FaRegCalendarCheck
              style={{
                color: "rgb(216, 31, 40)",
                fontSize: "20px",
                marginTop: "-5px",
              }}
            />
          </>
          Delivery date before checkout
        </div>
        <div className="pay_holder">
          <>
            <FaRegComment
              style={{
                color: "rgb(216, 31, 40)",
                fontSize: "25px",
                marginTop: "-5px",
              }}
            />
          </>
          Support on WhatsApp
        </div>
      </article>
      <div className="steps_holder">
        <h2>How It Works</h2>
        <div className="steps_container">
          <div className="steps_text">
            <div className="steps_icon">
              <GoGift style={{ fontSize: "20px", color: "red" }} />
            </div>
            <span>STEP 1</span>
            <h3>Choose the gift and destination</h3>
            <p>Pick a gift and tell us where it is going.</p>
          </div>
          <div className="steps_text">
            <div className="steps_icon">
              <GoGift style={{ fontSize: "20px", color: "red" }} />
            </div>
            <span>STEP 2</span>
            <h3>Add their address and your note</h3>
            <p>Write the message they'll read when it arrives.</p>
          </div>
          <div className="steps_text">
            <div className="steps_icon">
              <FiTruck style={{ fontSize: "20px", color: "red" }} />
            </div>
            <span>STEP 3</span>
            <h3>We deliver and you track every step</h3>
            <p>Follow your gift from our hands to their doorstep.</p>
          </div>
        </div>
        <p>You'll know the delivery date before you pay.</p>
      </div>
    </section>
  );
};

export default Works;

import Form from "./form";
import Map from "../CheckOut/map";


export default function Contact() {


  return (
    <div className="relative overflow-hidden bg-white">
      <div className="container">
        {/* TitlePage */}
        <div className="d-flexCenter">

          <h1 className="font-Tinos text-dark font-bold text-[30px] leading-[100%] lg:text-[80px] text-center">
            Contact Us
          </h1>
          <div className="w-[50px]" />
        </div>
        <p className="p-Primary text-center mt-[40px] px-[15px] lg:px-[50px] text-darkLight">We love hearing from our customers. Feel free to share your experience or ask any questions you may have.</p>
        <Form />
        <div className="d-flexCenter">
          <button
            className="mt-[50px] lg:mt-[85px] w-[311px] h-[59.64px]
                     text-white lg:text-[25px] text-[14.91px]
                     font-normal leading-[110%]
                      lg:w-[540px] 
                      lg:rounded-[20px] d-flexCenter rounded-[11.93px]
                       lg:h-[100px] bg-primary"
          >
            Submit
          </button></div>
      </div>
      <div className="mt-[100px]">< Map /></div>
    </div>
  );
}

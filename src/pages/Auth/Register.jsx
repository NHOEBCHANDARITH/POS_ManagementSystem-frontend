import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faIdCardClip } from "@fortawesome/free-solid-svg-icons/faIdCardClip";
import { faUser , faIdCard , faEnvelope ,  } from "@fortawesome/free-regular-svg-icons";
import { faLock  , faEye , faEyeSlash  , faKeyboard , faUserCheck , faKey , faArrowLeft , faShieldHalved} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useEffect } from "react";
import Swal from "sweetalert2";
function Register() {
    const [Time , Settime] = useState(60) ;
    const [showPassword , SetshowPasswrod] = useState(false);
    const [Name , Setname] = useState("");
    const [Id , Setid] = useState("");
    const [Email , Setemail] = useState("");
    const [Role , Setrole] = useState("");
    const [Pin , Setpin] = useState("");
    const [Password , Setpassword] = useState("");
    const [Confirmpassword , Setconfirmpassword] = useState("");
    const [Authkey , Setauthkey] = useState(""); 
    useEffect(()=>{
        if (Time <= 0) return;
        const Timer = setInterval(() => {
           Settime((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(Timer); 
    } , [Time]);
    const handlereset = () =>{
        Settime(60);
        Setauthkey("");
    }
    const handlingsubmit = (e) =>{
        e.preventDefault();
        if(Name!=="" && Id!=="" && Email!=="" && Role!=="" && Pin!=="" && Password !=="" && Confirmpassword!==""){
            if(Password == Confirmpassword){
        console.log(Name);
        console.log(Id);
        console.log(Email)
        console.log(Role);
        console.log(Pin);
        console.log(Password);
        console.log(Confirmpassword);
        console.log(Authkey);
        
        Setname("") ;
        Setid("");
        Setemail("");
        Setrole("");
        Setpin("");
        Setpassword("");
        Setconfirmpassword("");
        Setauthkey("");
        }else{
            Swal.fire({
  icon: "error",
  title: "Password and Confirmpassword Has Something Wrong",
  text: "Something went wrong!",
});
        }
        }else{
            Swal.fire({
  icon: "error",
  title: "Sorry you forget To input Something",
  text: "Something went wrong!",
});
        }
    }
        return (
        <div className="w-full h-full py-20 bg-blue-50" >
            <div className="w-11/12 max-w-150 bg-white m-auto rounded-2xl p-7">
                <div className="flex justify-between gap-2">
                    <div className="gap-2  xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                        <FontAwesomeIcon className="mr-1 text-gray-700" icon={faIdCardClip} />
                        <span className="text-gray-500 ">
                            STATION SECURITY POLICY V4.8
                        </span>
                    </div>
                    <div className="gap-2 px-3  bg-blue-50 rounded-2xl flex xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                        <div className="w-3 h-3 xl:mt-1.5 md:mt-1.5 lg:mt-1.5 sm:mt-1.5 mt-1 rounded-full bg-green-400">

                        </div>
                        <span className="text-gray-500 ">
                            Auth Gate Active
                        </span>
                    </div>
                </div>
                <div className=" font-bold mt-4 xl:text-[22px] lg:text-[22px] md:text-[22px] sm:text-[22px] text-[20px]">
                    Register New Staff
                </div>
                <div className="text-gray-500 xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                    Provision new POS operator or manager access for APEX GEAR Store #04.
                </div>
                <div className="mt-7">
                    <form action="" onSubmit={handlingsubmit}>
                        <div className="flex xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                            <div className="w-1/2 pr-4 relative ">
                                <label className="">Full Name</label>
                                <input value={Name} onChange={(e)=>Setname(e.target.value)} className= " pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type="text" placeholder="  Enter Name" />  
                                <FontAwesomeIcon icon={faUser} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                                </div>
                            <div className="w-1/2  relative">
                                <label htmlFor="">
                                    Employee ID
                                </label>
                                <input value={Id} onChange={(e)=>Setid(e.target.value)} className="pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type="text" placeholder="  Enter ID" />
                                <FontAwesomeIcon icon={faIdCard} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                            </div>
                        </div>
                        <div className="w-full mt-7 relative xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                            <label htmlFor="">Store Email Address</label>
                            <input value={Email} onChange={(e)=>Setemail(e.target.value)} type="email" className="pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" placeholder="Enter Email" />
                            <FontAwesomeIcon icon={faEnvelope} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                        </div>
                        <div className="mt-7 xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                            <label htmlFor="">Assigned</label>
                            <div className="w-full bg-blue-100 rounded-2xl p-2 flex my-2">
                                <div className="w-1/12 flex justify-center">
                                    <input type="radio" name="role" checked={Role==="Cashier"} value="Cashier" onChange={(e)=>Setrole(e.target.value)} />
                                </div>
                                <div className="w-11/12 flex-col">
                                <div className="flex justify-between w-full">
                                    <div className="font-bold">
                                        Cashier
                                    </div>
                                    <div>
                                        <span className="bg-gray-100 px-1 text-[12px]">
                                            Register level
                                        </span>
                                    </div>
                                </div>
                                <div className="text-gray-500"> 
ster & Cas                                    Regih Handling
                                </div>
                                </div>
                            </div>
                            <div className="w-full bg-blue-100 rounded-2xl p-2 flex my-2">
                                <div className="w-1/12 flex justify-center">
                                    <input type="radio" name="role" checked={Role==="Manager"} value="Manager" onChange={(e)=>Setrole(e.target.value)} />
                                </div>
                                <div className="w-11/12 flex-col">
                                <div className="flex justify-between w-full">
                                    <div className="font-bold">
                                        Manager
                                    </div>
                                    <div>
                                        <span className="bg-gray-100 px-1 text-[12px]">
                                            Supervisor
                                        </span>
                                    </div>
                                </div>
                                <div className="text-gray-500"> 
                                    Overrides & Reports
                                </div>
                                </div>
                            </div>
                            <div className="w-full bg-blue-100 rounded-2xl p-2 flex my-2">
                                <div className="w-1/12 flex justify-center">
                                    <input type="radio" name="role" checked={Role==="Administractor"}  value="Administractor" onChange={(e)=>Setrole(e.target.value)}/>
                                </div>
                                <div className="w-11/12 flex-col">
                                <div className="flex justify-between w-full">
                                    <div className="font-bold">
                                        Adminstractor
                                    </div>
                                    <div>
                                        <span className="bg-blue-400 text-white px-1 text-[12px]">
                                            Full Root
                                        </span>
                                    </div>
                                </div>
                                <div className="text-gray-500"> 
                                    Full System & Vault Access
                                </div>
                                </div>
                                
                            </div>
                            <div className="w-full mt-7 relative">
                                    <label htmlFor="">Default 4-Digit Quick PIN</label>
                                    <input value={Pin} onChange={(e)=>Setpin(e.target.value)} className="pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type={showPassword ? 'text' : 'password'} name="" id="" placeholder="Enter PIN" />
                                    <FontAwesomeIcon icon={faKeyboard} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                                    {
                                        showPassword ? <FontAwesomeIcon onClick={() => SetshowPasswrod(!showPassword)} icon={faEyeSlash} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 right-4"/> : <FontAwesomeIcon onClick={() => SetshowPasswrod(!showPassword)} icon={faEye} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 right-4"/>
                                    }
                                </div>
                        </div>
                        <div className="flex pt-7 xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                            <div className="w-1/2 pr-4 relative">
                                <label className="">Master Password</label>
                                <input value={Password} onChange={(e)=>Setpassword(e.target.value)} className= " pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type="password" placeholder="  Enter Password" />  
                                <FontAwesomeIcon icon={faLock} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                                </div>
                            <div className="w-1/2  relative">
                                <label htmlFor="">
                                    Confirm Password
                                </label>
                                <input value={Confirmpassword} onChange={(e)=>Setconfirmpassword(e.target.value)} className="pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type="password" placeholder="  Enter Confirm Password" />
                                <FontAwesomeIcon icon={faUserCheck} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                            </div>
                        </div>
                         <div className="w-full flex mt-7 relative xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                                <div className="w-3/4">
                                    <label htmlFor="">Authorization Key ({Time > 0 ? `${Time}s` : "Expired"})</label>
                                <input value={Authkey} onChange={(e)=>Setauthkey(e.target.value)} className="pl-10 w-full mt-1 bg-blue-100 py-3 px-2 rounded-2xl" type="password" placeholder="Enter 6 Digit" />
                                <FontAwesomeIcon icon={faKey} className="absolute xl:top-11 lg:top-11 md:top-11 sm:top-11 top-9 left-4"/>
                                </div>
                                <div className="w-3/12 xl:mt-7 lg:mt-7 sm:mt-7 md:mt-7 mt-5 ml-2">
                                <button type="button" onClick={handlereset} className="w-full py-3 bg-blue-600 text-white border rounded-2xl border-blue-600 hover:bg-blue-100 transition hover:text-black">
                                    Resend
                                </button>
                                </div>
                            </div>
                                <button type="submit" className="w-full border-2 border-blue-600 text-center mt-7 bg-blue-700 text-white rounded-2xl hover:text-blue-700 hover:bg-blue-100 transition py-3">
                                    Create Staff Account
                                </button>
                                <button className="w-full mt-2 py-3 rounded-2xl bg-blue-100">
                                <FontAwesomeIcon icon={faArrowLeft} />Back to Staff Login
                                </button> 
                            <div className="w-full flex bg-blue-100 mt-7 rounded-2xl py-2 xl:text-[16px] lg:text-[16px] md:text-[16px] sm:text-[16px] text-[12px]">
                                <div className="w-1/12 text-center">
                                     <FontAwesomeIcon icon={faShieldHalved} />
                                </div>
                                <div className="w-11/12">
                                    <div className="font-bold">
                                        STATION CRYTIOGRAPHIC PROTOCOL
                                    </div>
                                    <div>
                                        All acounts are bound to terminal hardware hash #WS04. PINs and tokens are stored in the station's secure enclave pursuant to PCI-DSS level 1 terminal standards. Unsynchronized credential tampering triggers workstation lock.
                                    </div>
                                </div>
                            </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
<style>

</style>
export default Register
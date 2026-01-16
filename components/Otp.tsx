"use client";
 
import {
  useEffect,
  useRef,
  useState,
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
} from "react";
 
const Otp: React.FC = () => {
  const OTP_LENGTH = 4;
 
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
 
  const inputRefs = useRef<HTMLInputElement[]>([]);
 
  // Auto focus first OTP input
  useEffect(() => {
    if (showOtpInput && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [showOtpInput]);
 
  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };
 
  const handlePhoneSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
 
    const regex = /[^0-9]/g;
 
    if (phoneNumber.length !== 10 || regex.test(phoneNumber)) {
      alert("Please enter a valid 10 digit phone number");
      return;
    }
 
    // Simulate API call success
    setShowOtpInput(true);
  };
 
  const handleOtpChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
 
    if (isNaN(Number(value))) return;
 
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
 
    // Move to next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
 
    // Submit when all filled
    const combinedOtp = newOtp.join("");
    if (combinedOtp.length === OTP_LENGTH && !newOtp.includes("")) {
      handleOtpSubmit(combinedOtp);
    }
  };
 
  const handleOtpKeyDown = (
    index: number,
    e: KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
 
  const handleOtpClick = (index: number) => {
    inputRefs.current[index]?.setSelectionRange(1, 1);
 
    if (index > 0 && !otp[index - 1]) {
      const firstEmptyIndex = otp.indexOf("");
      inputRefs.current[firstEmptyIndex]?.focus();
    }
  };
 
  const handleOtpSubmit = (otpValue: string) => {
    console.log("Login Successful with OTP:", otpValue);
    alert(`Login Successful with OTP: ${otpValue}`);
  };
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl rounded-2xl shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-white">
          Phone Verification
        </h1>
 
        {!showOtpInput ? (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <input
              type="text"
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              placeholder="Enter 10 digit phone number"
              className="w-full px-4 py-3 border rounded-lg outline-none text-white"
            />
 
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-gray-600">
              Enter OTP sent to{" "}
              <span className="font-semibold">{phoneNumber}</span>
            </p>
 
            <div className="flex justify-center gap-3">
              {otp.map((value, index) => (
                <input
                  key={index}
                  type="text"
                  ref={(el) => {
                    if (el) inputRefs.current[index] = el;
                  }}
                  value={value}
                  onChange={(e) => handleOtpChange(index, e)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  onClick={() => handleOtpClick(index)}
                  className="w-12 h-12 text-center text-xl font-semibold border rounded-lg text-white outline-none"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
 
export default Otp;
 
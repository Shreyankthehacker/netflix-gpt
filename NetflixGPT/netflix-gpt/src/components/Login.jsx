import LoginBox from "./LoginBox"
import SignUp from "./SignUp"
const Login = () => {
  return (
    <div className=" h-screen w-full">
      {/* Background image */}
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
        alt="background"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Login box */}
      <div className="dark absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/12 h-[500px]">
  <LoginBox />
</div>

    </div>
  )
}

export default Login

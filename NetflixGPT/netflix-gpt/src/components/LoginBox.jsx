import checkvalidate from "../utils/validate"
import { Button } from "./ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { useState , useRef } from "react"
import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "firebase/auth";
import {auth} from '../utils/firebase'
import { useNavigate } from "react-router-dom"


const  LoginBox =() =>{

  const name = useRef(null)
  const email = useRef(null)
  const password = useRef(null)
  const [isLogin , setisLogin]  = useState(true)
  const navigate = useNavigate()
  const [errorMsg , setErrormsg]  = useState(null); 

  const toggleSignInForm=()=>{
    setisLogin(!isLogin)
  }
  
  const handleButton = () => {
    const emailVal = email.current?.value;
    const passwordVal = password.current?.value;
  
    const errormsg = checkvalidate(emailVal, passwordVal);
    console.log(errormsg);
    setErrormsg(errormsg);
    if(errorMsg)return;
    // else now login
    console.log(passwordVal)
    if(!isLogin){
      createUserWithEmailAndPassword(auth, emailVal, passwordVal)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user)
    alert(`Congrats ${name.current?.value} you have successfully created a account`);
    // ...
    navigate("/browse")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
    console.log("Error msg",errorCode,errorMessage)
  });

    }


    else{
      signInWithEmailAndPassword(auth, emailVal, passwordVal)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        alert("Successfully logged in")
        // ...
        navigate("/browse")
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log("error msg",errorCode,errorMessage)
      });
    }

  };
  

  // can use state variable or use reference


  return (
    <Card className="w-full max-w-sm h-[500px] gap-y-12 bg-black/70">
      <CardHeader>
        <CardTitle>{isLogin?"Sign Up to your account":"Sign in your account"} </CardTitle>
      
        <CardAction>
          <Button variant="link"
          onClick = {toggleSignInForm}
          >{isLogin?"Sign In":"Sign Up"}</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e)=>e.preventDefault()}>
          <div className="flex flex-col gap-6">
         {!isLogin && <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
              ref = {name}
                id="name"
                type="name"
                placeholder="Shreyank"
                required
              />
            </div>}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
              ref = {email}
                id="email"
                type="email"
                placeholder="shreyank@gmail.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label  htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input ref = {password} id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <p className="text-red">{errorMsg}</p>
        <Button type="submit" className="w-full bg-red-600"
        
        onClick = {handleButton}
        >
        {!isLogin?"Sign In":"Sign Up"}
        </Button>
    <p className="py-4" 
    onClick={toggleSignInForm}
    >
{isLogin?"New to Netflix ? Sign up now": "Already registered ? sign up now"}

    </p>
      </CardFooter>
    </Card>
  )
}

export default LoginBox;
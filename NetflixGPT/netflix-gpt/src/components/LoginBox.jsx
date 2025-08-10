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
import { useState } from "react"

const  LoginBox =() =>{

  const [isLogin , setisLogin]  = useState(true)

  const toggleSignInForm=()=>{
    setisLogin(!isLogin)
  }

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
        <form>
          <div className="flex flex-col gap-6">
         {!isLogin && <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="name"
                placeholder="Shreyank"
                required
              />
            </div>}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="shreyank@gmail.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full bg-red-600">
          Login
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
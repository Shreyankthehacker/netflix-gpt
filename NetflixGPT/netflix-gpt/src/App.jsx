import Body from "./components/Body.jsx"
import Header from "./components/Header.jsx"
import {Provider}  from "react-redux"
import appStore from "./utils/appStore.js"

const App = () =>{
    
    console.log("app")
    return (
        <div>
            
        <Provider store = {appStore} >
        <Header/>
        <Body/>
        </Provider>
        </div>
    )
}

export default App
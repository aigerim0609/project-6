
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Contacts } from "./components/Contacts";

export const data = [
    {
        router:'/',
        exact:true,
        name:"Главная",
        element:()=><Home/>
    },
    {
        router:'/about',
        exact:true,
        name:"О нас",
        element:()=><About/>
    },
    {
        router:'/contacts',
        exact:true,
        name:"Контакты",
        element:()=><Contacts/>
    },
]
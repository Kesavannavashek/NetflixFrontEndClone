
import LanguageIcon from '@mui/icons-material/Language';
export default function Footer(){

    return(
       
        <div className="text-gray-500 m-auto w-3/4 ">
            <p className="my-[20px]">Questions? Call 000-800-040-1844</p>
            <div className="grid grid-cols-3 ml-8">
                <a className="my-2" href="">FAQ</a>
                <a className="my-2" href="">Help Center</a>
                <a className="my-2" href="">Account</a>
                <a className="my-2" href="">Media Center</a>
                <a className="my-2" href="">Investor Relation</a>
                <a className="my-2" href="">Jobs</a>
                <a className="my-2" href="">Ways To Watch</a>
                <a className="my-2" href="">Terms Of Use</a>
                <a className="my-2" href="">privacy</a>
                <a className="my-2" href="">Cookie preference</a>
                <a className="my-2" href="">Corporate Information</a>
                <a className="my-2" href="">Contact Us</a>
                <a className="my-2" href="">Speed Test</a>
                <a className="my-2" href="">Legal Notices</a>
                <a className="my-2" href="">Only On NetfLix</a>
            </div>
           <div className="w-fit my-2 p-3 rounded-lg bg-transparent border "> 
            
           <LanguageIcon/>
            <select className='mx-2 bg-transparent' name="language" id="lang">
            
                 
                <option className="bg-black" value="eng">English</option>
                <option className="bg-black" value="tam">Tamil</option>
                <option className="bg-black" value="mand">Mandarin</option>
            </select>

            </div>
            

            <p className="my-2 mx-6 text-lg">Netflix India</p>
        </div>
        
    )
}
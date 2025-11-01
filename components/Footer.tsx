import Image from "next/image";
import Link from "next/link";
import FbIcon from "@/assets/icons/fb.svg";
import IgIcon from "@/assets/icons/insta.svg";
import XIcon from "@/assets/icons/x.svg";
import YtbIcon from "@/assets/icons/ytb.svg";
import ThreadsIcon from "@/assets/icons/threads.svg";
import LinkedinIcon from "@/assets/icons/linkedin.svg";

import EmailIcon from "@/assets/icons/email.svg";
import PhoneIcon from "@/assets/icons/phone.svg";
import LocationDotIcon from "@/assets/icons/location-dot.svg";

const Footer = () => {
    return(
        <footer>
            <div className="tc-container">
                <div className="menu-list">
                    <div className="menu-item">
                        <div className="menu-box">
                            <h6 className="title">Columbia mongolia</h6>
                            <div className="menu-link">
                                <Link href="/about-us">Бидний тухай</Link>
                                <Link href="/faq">Түгээмэл асуултууд</Link>
                                <Link href="/terms-of-service">Үйлчилгээний нөхцөл</Link>
                                <Link href="/return-policy">Бараа буцаалтын журам</Link>
                                <Link href="/privacy-policy">Нууцлалын бодлого</Link>
                                <Link href="/delivery">Хүргэлт</Link>
                            </div>
                        </div>
                    </div>
                    <div className="menu-item">
                        <div className="menu-box">
                            <h6 className="title">Салбар байршил</h6>
                            <div className="menu-link">
                                <Link href="#">Аянчин Мегастор</Link>
                                <Link href="#">Улсын Их дэлгүүр</Link>
                                <Link href="#">Эрдэнэт Баян Их дэлгүүр</Link>
                                <Link href="#">Онлайн дэлгүүр</Link>
                                <Link href="#">Централ тауэр</Link>
                                <Link href="#">Шангри-ла молл</Link>
                                <Link href="#">Хүннү молл</Link>
                            </div>
                        </div>
                    </div>
                    <div className="menu-item">
                        <div className="menu-box">
                            <h6 className="title">Ангилал</h6>
                            <div className="menu-link">
                                <Link href="#">Шинэ эрэлттэй</Link>
                                <Link href="#">Хямдрал</Link>
                                <Link href="#">Эрэгтэй</Link>
                                <Link href="#">Эмэгтэй</Link>
                                <Link href="#">Хүүхдийн</Link>
                                <Link href="#">Гутал</Link>
                                <Link href="#">Аяны хэрэгсэл</Link>
                                <Link href="#">Ажлын хувцас</Link>
                            </div>
                        </div>
                    </div>
                    <div className="menu-item">
                        <div className="menu-box mb-4">
                            <h6 className="title">Хэрэглэгч</h6>
                            <div className="menu-link">
                                <Link href="#">Бүртгүүлэх</Link>
                                <Link href="#">Нэвтрэх</Link>
                                <Link href="#">Нууц үг мартсан</Link>
                            </div>
                        </div>
                        <div className="menu-box">
                            <h6 className="title">Холбоо барих</h6>
                            <div className="menu-link">
                                <Link href="#"><div className="icon"><EmailIcon/></div> <p>info@columbia.mn</p></Link>
                                <Link href="#"><div className="icon"><PhoneIcon/></div> <p>976 11 319211</p></Link>
                                <Link href="#"><div className="icon"><LocationDotIcon/></div> <p>Улаанбаатар хот, Хан-Уул дүүрэг, 2-р хороо, Чингисийн өргөн чөлөө 201/3</p></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="social">
                    <Link href="#"><FbIcon/></Link>
                    <Link href="#"><IgIcon/></Link>
                    <Link href="#"><ThreadsIcon/></Link>
                    <Link href="#"><YtbIcon/></Link>
                    <Link href="#"><XIcon/></Link>
                    <Link href="#"><LinkedinIcon/></Link>
                </div>
                <div className="copy-right">
                    <p>© 2025 Columbia Sportswear Company. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;
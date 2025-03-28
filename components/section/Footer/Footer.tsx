import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <div id="footer" className="wrapper">
            <div className="border-t border-white/20">
                <div className="py-2">
                    <div className="">
                        <div className="logo py-12 flex justify-between">
                            <div className="flex flex-col gap-4">
                                <Link href={"/"}>
                                    <Image className="hover:scale-105 transition-all duration-300" src="/assets/img/logo4.svg" alt="logo" width={120} height={120} />
                                </Link>

                            </div>
                            <div className=" flex flex-col items-end">
                                <Link href={"tel:+48799220330"} className="flex gap-2">
                                    <p>Tel: +48 799 220 330</p>
                                </Link>
                                <Link href={"mailto:hello@qai.eus"} className="flex gap-2">
                                    <p>E-mail: hello@qai.eus</p>
                                </Link>
                                <p className="">ul.Mikołaja Kajki 10-12, 10-547 Olsztyn</p>

                            </div>
                        </div>
                    </div>
                    <div className="py-4 flex justify-between bg-gray-box/35 rounded-xl p-4">
                        <p className="text-white/50">Copyright © 2025. All rights reserved by qAi</p>
                        <Link href={"/privacypolicy"}>
                            <p className="text-neutral-500">privacy policy</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
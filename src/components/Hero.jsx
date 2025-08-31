import { easeInOut, motion } from "motion/react";
import { useEffect, useState } from "react";

export const Hero = () => {
    const [showNavbar, setShowNavbar] = useState(true);

    useEffect (() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            if (scrollTop > 100) {
            setShowNavbar(false);
            } else {
            setShowNavbar(true);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div>
            {/* NAVBAR START */}
            <nav className={`transition-all duration-300 ease-in-out transform ${showNavbar ? "translate-y-0" : "-translate-y-full"} bg-[#F7FCEC] w-full max-w-full shadow-[0_8px_6px_-4px_rgba(0,0,0,0.2)] flex justify-center items-center
            fixed top-0 z-60`}>
                <div className="flex flex-row justify-center items-center gap-17 font-nunito text-[#878787] font-bold">
                    <a> <img src="/src/assets/logo.svg" alt="logo" /> </a>
                    <a className="flex flex-row gap-2 text-[#49572C] hover:cursor-pointer"> <img src="/src/assets/li_home.svg" alt="home"/>Home</a>
                    <a className="flex flex-row gap-2 text-[#076673]"> <img src="/src/assets/ambass.png" alt="ambass" />Ambassador</a>
                    <a className="flex flex-row gap-2"> <img src="/src/assets/li_building-2.png" alt="about" />About Fasilkom</a>
                    <a className="flex flex-row gap-2"> <img src="/src/assets/li_contact-2.png" alt="announce" />Announcement</a>
                    <a className="flex flex-row gap-2"> <img src="/src/assets/WoF.png" alt="WoF" />Wall Of Fame</a>
                    <a className="flex flex-row gap-2"> <img src="/src/assets/regist.png" alt="register" />Registration Page</a>
                    <a className="rounded-2xl bg-[#49572C] px-6 py-3 shadow-lg text-white">Login</a>
                </div>
            </nav>
            {/* NAVBAR END */}

            {/* TEXT 1 START */}
            <div className="flex justify-center items-center mt-30 flex-col ">
                <h3 className="text-6xl font-league font-bold text-[#474700] text-shadow-md">Part of Open House Fasilkom</h3>
                <p className="text-xl font-nunito text-[#474700] mt-3 text-center text-shadow-sm font-bold">Bagian-bagian dari kepanitiaan Open House Fasilkom dan 
                    <br/> penjelasannya masing-masing</p>
            </div>
            {/* TEXT 2 END */}

            {/* BORDER HIJAU BELAKANG START */}
            <div className="relative flex flex-row justify-center items-center mt-8 gap-18 z-30">
                <div className="rounded-3xl px-12 py-10 bg-[#677846] w-[360px] h-[230px] [box-shadow:4px_4px_12px_rgba(102,95,66,0.5),-4px_-4px_12px_rgba(102,95,66,0.5)]"></div>
                <div className="rounded-3xl px-12 py-10 bg-[#677846] w-[360px] h-[230px] [box-shadow:4px_4px_12px_rgba(102,95,66,0.5),-4px_-4px_12px_rgba(102,95,66,0.5)]"></div>
                <div className="rounded-3xl px-12 py-10 bg-[#677846] w-[360px] h-[230px] [box-shadow:4px_4px_12px_rgba(102,95,66,0.5),-4px_-4px_12px_rgba(102,95,66,0.5)]"></div>
            </div>
            {/* BORDER HIJAU BELAKANG END */}

            {/* BORDER DEPAN START */}
            <div className="relative flex flex-row justify-center items-center mt-[-210px] ml-16 m-1 gap-18 z-40">
                {/* BORDER 1 : HUMAS START*/}
                <motion.div
                whileHover={{scale: 1.1}}
                className="rounded-3xl px-12 py-10 bg-[#F7FCEC] w-[360px] h-[290px] [box-shadow:0px_4px_4px_rgba(0,0,0,0.25)]">
                    <div className="flex flex-col justify-center items-center">
                        <img src="/src/assets/heart.png" alt="" />
                        <h3  className="mt-5 font-league font-bold text-5xl text-[#474700]">Humas</h3>
                        <p className="mt-3 font-ubuntu text-lg text-[#474700]"> Lorem ipsum dolor sit amet, <br/> consectetur adipiscing elit. Ut <br/> dui orci ac egestas. </p>
                    </div>
                </motion.div>
                {/* BORDER 1 : HUMAS END */}

                {/* BORDER 2 : CHEF START */}
                <motion.div
                whileHover={{scale: 1.1}}
                 className="rounded-3xl px-12 py-10 bg-[#F7FCEC] w-[360px] h-[290px] [box-shadow:0px_4px_4px_rgba(0,0,0,0.25)]">
                    <div className="flex flex-col justify-center items-center">
                        <img src="/src/assets/chef.png" alt="" />
                        <h3  className="mt-5 font-league font-bold text-5xl text-[#474700]">Chef</h3>
                        <p className="mt-3 font-ubuntu text-lg text-[#474700]"> Lorem ipsum dolor sit amet, <br/> consectetur adipiscing elit. Ut <br/> dui orci ac egestas. </p>
                    </div>
                </motion.div>
                {/* BORDER 2 : CHEF END */}

                {/* BORDER 3 : ACARA START */}
                <motion.div
                whileHover={{scale: 1.1}}
                 className="rounded-3xl px-12 py-10 bg-[#F7FCEC] w-[360px] h-[290px] [box-shadow:0px_4px_4px_rgba(0,0,0,0.25)]">
                    <div className="flex flex-col justify-center items-center">
                        <img src="/src/assets/acara.png" alt="" />
                        <h3  className="mt-5 font-league font-bold text-5xl text-[#474700]">Acara</h3>
                        <p className="mt-3 font-ubuntu text-lg text-[#474700]"> Lorem ipsum dolor sit amet, <br/> consectetur adipiscing elit. Ut <br/> dui orci ac egestas. </p>
                    </div>
                </motion.div>

            </div>
            {/* BORDER DEPAN END */}

            {/* REGISTER BUTTON */}
            <div className="relative flex justify-center items-center mt-20 z-35">
                <motion.div
                whileHover={{ scale: 1.1}}
                whileTap={{ scale: 0.9}}
                className="rounded-2xl bg-[#49572C] px-7 py-4 shadow-md flex flex-row gap-5">
                    <img className="w-full h-full py-1" src="/src/assets/register.png" alt="register1" />
                    <motion.a className="text-2xl text-[#F7FCEC] font-nunito font-bold text-center"> Register </motion.a>
                    <img className="w-full h-full py-1" src="/src/assets/register.png" alt="register2" />
                </motion.div>
            </div>
            {/* CONTACT PERSON START */}
            <div className="flex justify-center items-center mt-10">
                <div className=" relative rounded-3xl bg-[#1D969C] w-[1200px] h-[313px] overflow-hidden [box-shadow:4px_4px_12px_rgba(0,0,0,0.5)]">
                    <div className="relative z-20">
                        <h3 className="font-league text-4xl font-bold text-[#FFFFFF] ml-30 mt-30">Butuh Bantuan atau Memiliki Pertanyaan?</h3>
                        <h3 className="font-ubuntu text-2xl font-bold text-[#FFFFFF] ml-30">Hubungi kami pada kontak berikut untuk bantuan lebih lanjut</h3>
                    </div>
                    

                    <div className="flex flex-row mt-8 ml-30 gap-7 z-10">
                        <motion.div 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.85 }}
                        className="rounded-2xl w-[211px] h-[48px] bg-[#49572C] flex flex-row justify-center items-center gap-4 z-10">
                            <img className="w-[24px] h-[24px]" src="/src/assets/contact.png" alt="contact" />
                            <a className="text-md text-[#F7FCEC] font-nunito font-bold">Contact Person 1</a>
                        </motion.div>

                        <motion.div 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.85 }}
                        className="relative rounded-2xl w-[211px] h-[48px] bg-[#49572C] flex flex-row justify-center items-center gap-4 z-10">
                            <img className="w-[24px] h-[24px]" src="/src/assets/contact.png" alt="contact" />
                            <a className="text-md text-[#F7FCEC] font-nunito font-bold">Contact Person 2</a>
                        </motion.div>
                    </div>
                    <motion.img
                    animate={{ y: [0, 1, 0] }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut"
                    }}
                    className="absolute top-0 left-0 h-full object-contain z-5" src="/src/assets/accs1.png" alt="decoration1" />
                    <motion.img
                    animate={{ y: [0, 2, 0] }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut",
                    }}
                    className="absolute top-0 right-0 h-full object-contain z-5" src="/src/assets/accs2.png" alt="decoration2" />
                    <img className="absolute bottom-0 right-3 h-[162px] object-contain z-0" src="/src/assets/accs3.png" alt="decoration3" />
                    <motion.img
                    animate={{ y: [0, 5, 0] }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut",
                    }}
                    className="absolute bottom-0 right-25 object-contain z-5 h-[190px]" src="/src/assets/pandakawai.png" alt="panda imut kecil pacil love" />
                    <img className="absolute bottom-0 w-full z-3" src="/src/assets/accs4.png" alt="decoration4" />
                </div>
            </div>
            {/* CONTACT PERSON END */}
            <img className="w-full mt-[-730px] z-0" src="/src/assets/footer.png" alt="footer" />

        </div>
    )
}
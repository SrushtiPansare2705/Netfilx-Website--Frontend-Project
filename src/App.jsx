import { useRef, useState } from "react";

function App() {

    // =========================
    // STATES
    // =========================

    const [email, setEmail] = useState("");

    const [language, setLanguage] = useState("English");

    const [activeFAQ, setActiveFAQ] = useState(null);

    const sliderRef = useRef(null);


    // =========================
    // MOVIES
    // =========================

    const movies = [
        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABVwkctHoZyXX6x_Wh9ZoVju5V4_FsQpH0O4FmVxA5gQak9__L6X8OV0HBUaKnNLEe1VsXAOZDZmReBW8xLKNTBlXHs4h-llwpiBovnFEX_9QTQYqjZ0Hai2pZSdzgoYilvYw.jpg?r=e8a",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdMV-HZH6NUQ4JzFQwMEwjBSPGMpK6LyHgHQA--Ltd61GC5AD4uc7CTp_c7knmrBLo5he7BkKB1jK7q5vG4jZWaZRtHjWxxUTnczNbIDnZabra5ociBeiC-bcNRC1BMyf8Zl.jpg?r=f34",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABY2_EC-g09WUfVf1SHef_vI5NIe0eBz4U-6zDMhmzjs0cA9jTeIeDqT6tYJ5Rt-hxRpGrlE537JJSyT6LTdh5hknoruv_ydBRV4.jpg?r=0e8",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXrjUCgGHsbjAA619W2iDa77-ByFKt3ODuNlZCm_iaJHI-2wIKpo64ZgPm_LHvksS0DCY-MlwmB7M59oXTgK5C1N408_WezYMhhDzOd1S5Vr_ZMfNwKXWIeZXdOhZ9jLFVk9.jpg?r=dff",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABQvHFiawWxEI_Gxvdit-OjBFmXo0qgW9P1I3HGTVMpm1QjgceLkrPinPJcTM91FLdcneyoHxYxCS7LxpLr6zCM6LMegPCtA_Urc.jpg?r=902",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABb8-zieNHzR-0TSVZM8BoWbx-Zp1bE43rsozMOwmADdARfaLDGMvmImWS32K7YiKj7XDWycD21KthZcnViQlYI6IGJeo-Sc6q8I.jpg?r=32c",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABZsVE1PjBMN3aNUN8bNcXfa2aA1kx0mbw-KrzCrF9UtE5_ozUCiQ-OH57wPlsOjtXuPavBYP-E-D-v5t7fz4Wai8Wv4jmnpt6tc.jpg?r=4a4",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXsERu0jxHBUV4fl6lvzuekLxVDnkJWqKRy8Qqa2I7LS3CcUZelrN-I14Tk3MSfk2ny6w2k1VHDGPxH7qJ-2NpWGbf6zguEjxf8.jpg?r=e5d",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABZyst6jt4Yq-JEjIX8uuXYQ4Qsd_zOsYd6WsuDrpAiw78iqqFZQFjkyU_rl-LyYfrrEc5SD4D4ZWcFt-CwuurxvW_9sW12Z-gf-w_xYcKF7571oLx6v2HrMZzwaojuntQjcy.jpg?r=62a",

        "https://occ-0-2484-2164.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABSyEWnhjTjuqFw870rBScEnV2gTha0Gl7BmfSsX5e3RtJIM1eTzpnMRcInEiAcPfZDDUb75hwAh6s010xLSwWZvaH1iuN7CpRok.jpg?r=273",
    ];


    // =========================
    // REASONS
    // =========================

    const reasons = [
        {
            title: "Enjoy on your TV",
            text: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV and more.",
        },
        {
            title: "Download your shows to watch offline",
            text: "Save your favourites easily and always have something to watch.",
        },
        {
            title: "Watch everywhere",
            text: "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
        },
        {
            title: "Create profiles for kids",
            text: "Send kids on adventures with their favourite characters.",
        },
    ];


    // =========================
    // FAQ
    // =========================

    const faqs = [
        {
            question: "What is Netflix?",
            answer:
                "Netflix is a streaming service that offers movies, TV shows, documentaries and more.",
        },
        {
            question: "How much does Netflix cost?",
            answer:
                "Netflix offers different membership plans based on your requirements.",
        },
        {
            question: "Where can I watch?",
            answer:
                "You can watch Netflix on smart TVs, phones, tablets, laptops and other supported devices.",
        },
        {
            question: "How do I cancel?",
            answer:
                "You can cancel your membership anytime through your account settings.",
        },
        {
            question: "What can I watch on Netflix?",
            answer:
                "You can watch movies, TV shows, documentaries and Netflix original content.",
        },
        {
            question: "Is Netflix good for kids?",
            answer:
                "Netflix provides a dedicated kids experience with age-appropriate content.",
        },
    ];


    // =========================
    // EMAIL VALIDATION
    // =========================

    const handleGetStarted = () => {

        if (email.trim() === "") {
            alert("Please enter your email address.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert(`Welcome! Your email is ${email}`);
    };


    // =========================
    // SIGN IN
    // =========================

    const handleSignIn = () => {
        alert("Sign In button clicked!");
    };


    // =========================
    // SLIDER
    // =========================

    const scrollLeft = () => {

        sliderRef.current.scrollBy({
            left: -400,
            behavior: "smooth",
        });

    };


    const scrollRight = () => {

        sliderRef.current.scrollBy({
            left: 400,
            behavior: "smooth",
        });

    };


    // =========================
    // FAQ TOGGLE
    // =========================

    const toggleFAQ = (index) => {

        setActiveFAQ(
            activeFAQ === index ? null : index
        );

    };


    return (

        <div className="main">

            {/* ================= HEADER + HERO ================= */}

            <div className="back-img">

                <header className="header">

                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                        className="logo"
                        alt="Netflix Logo"
                    />

                    <div className="header-right">

                        <select
                            value={language}
                            onChange={(e) =>
                                setLanguage(e.target.value)
                            }
                        >

                            <option value="English">
                                English
                            </option>

                            <option value="Hindi">
                                Hindi
                            </option>

                        </select>


                        <button
                            className="sign-in"
                            onClick={handleSignIn}
                        >

                            Sign In

                        </button>

                    </div>

                </header>


                {/* ================= HERO ================= */}

                <section className="hero">

                    <div className="div-content"></div>


                    <div className="hero-content">

                        <h1>
                            Unlimited movies, shows, and more
                        </h1>

                        <h3>
                            Starts at ₹149. Cancel at any time.
                        </h3>

                        <p>
                            Ready to watch? Enter your email to create or restart your membership.
                        </p>


                        <div className="email-box">

                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                            />


                            <button
                                onClick={handleGetStarted}
                            >

                                Get Started

                                <i className="fa-solid fa-angle-right"></i>

                            </button>

                        </div>

                    </div>

                </section>

            </div>


            {/* ================= TRENDING ================= */}

            <section className="trending">

                <h2>
                    Trending Now
                </h2>


                <div className="trending-container">


                    <button
                        className="slider-button"
                        onClick={scrollLeft}
                    >

                        <i className="fa-solid fa-angle-left"></i>

                    </button>


                    <div
                        className="trending-row"
                        ref={sliderRef}
                    >

                        {movies.map((movie, index) => (

                            <div
                                className="card"
                                key={index}
                            >

                                <span className="rank">
                                    {index + 1}
                                </span>


                                <img
                                    src={movie}
                                    alt={`Movie ${index + 1}`}
                                />

                            </div>

                        ))}

                    </div>


                    <button
                        className="slider-button"
                        onClick={scrollRight}
                    >

                        <i className="fa-solid fa-angle-right"></i>

                    </button>

                </div>

            </section>


            {/* ================= MORE REASONS ================= */}

            <section className="reasons">

                <h2>
                    More reasons to join
                </h2>


                <div className="cards">

                    {reasons.map((reason, index) => (

                        <div
                            className="car"
                            key={index}
                        >

                            <h3>
                                {reason.title}
                            </h3>

                            <p>
                                {reason.text}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* ================= FAQ ================= */}

            <section className="faq">

                <h2>
                    Frequently Asked Questions
                </h2>


                {faqs.map((faq, index) => (

                    <div key={index}>

                        <div
                            className="faq-box"
                            onClick={() =>
                                toggleFAQ(index)
                            }
                        >

                            <span>
                                {faq.question}
                            </span>


                            <span className="faq-icon">

                                {activeFAQ === index
                                    ? "×"
                                    : "+"}

                            </span>

                        </div>


                        {activeFAQ === index && (

                            <div className="faq-answer">

                                {faq.answer}

                            </div>

                        )}

                    </div>

                ))}

            </section>


            {/* ================= EMAIL ================= */}

            <section className="email">

                <p>
                    Ready to watch? Enter your email to create or restart your membership.
                </p>


                <div className="email-box">

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />


                    <button
                        onClick={handleGetStarted}
                    >

                        Get Started

                        <i className="fa-solid fa-angle-right"></i>

                    </button>

                </div>

            </section>


            {/* ================= FOOTER ================= */}

            <footer>

                <p>
                    Questions? Call 000-800-919-1743
                </p>


                <div className="footer-links">

                    {[
                        "FAQ",
                        "Help Centre",
                        "Account",
                        "Media Centre",
                        "Investor Relations",
                        "Jobs",
                        "Ways to Watch",
                        "Terms of Use",
                        "Privacy",
                        "Cookie Preferences",
                        "Corporate Information",
                        "Contact Us",
                    ].map((link, index) => (

                        <a
                            href="#"
                            key={index}
                        >

                            {link}

                        </a>

                    ))}

                </div>


                <select>

                    <option>
                        English
                    </option>

                    <option>
                        Hindi
                    </option>

                </select>


                <p className="netflix">
                    Netflix India
                </p>

            </footer>

        </div>

    );

}

export default App;
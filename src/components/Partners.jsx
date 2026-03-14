import React, { useState } from 'react';

const Partners = () => {
  const [activeTeamMenu, setActiveTeamMenu] = useState(null);

  const toggleTeamMenu = (id) => {
    setActiveTeamMenu(activeTeamMenu === id ? null : id);
  };

  return (
    <>
            {/* partners section starts */}
    <section id="partners" className="partners-section">
      <div className="partners-container">
        {/*  Partners by Category  */}
        <div className="partners-categories">
          <div className="section-heading">
            <h1 className="heading-shadow">PARTNERS</h1>
            <h2 className="heading-small">

              <div>
                <div>P</div>
              </div>
              <div>
                <div>A</div>
              </div>
              <div>
                <div>R</div>
              </div>
              <div>
                <div>T</div>
              </div>
              <div>
                <div>N</div>
              </div>
              <div>
                <div>E</div>
              </div>
              <div>
                <div>R</div>
              </div>
              <div>
                <div>S</div>
              </div>
            </h2>
          </div>

          {/*  Hackathon  Partners  */}
          <div className="partners-sponsor-section partners-silver">
            <div className="partners-section-title">
              <h3 className="partners-silver-title">HACKATHON PARTNER</h3>
            </div>
            <div className="partners-flex">
              <a href="https://mlh.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/MLH-LOGO.png" alt="ETHINDIA LOGO" />
                </div>
              </a>
            </div>
          </div>

          {/*  Gold Partners  */}
          <div className="partners-sponsor-section partners-gold">
            <div className="partners-section-title">
              <h3 className="partners-gold-title">GOLD SPONSORS</h3>
            </div>
            <div className="partners-flex">

              <a href="https://github.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/Git-hub logo.png" alt="GIT-HUB LOGO" />
                </div>
              </a>

              <a href="https://devfolio.co/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/Devfolio.png" alt="DEVFOLIO LOGO" />
                </div>
              </a>



              <a href="https://bolt.new/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/bolt.png" alt="bolt LOGO" />
                </div>
              </a>


              <a href="https://thirdweb.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/third-web-02.png" alt="THIRDWEB LOGO" />
                </div>
              </a>


              <a href="https://codecrafters.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/codecrafters.jpg" alt="CODECRAFTERS LOGO" />
                </div>
              </a>

              <a href="https://orkes.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/orkes-logo.png" alt="ORKES LOGO" />
                </div>
              </a>

              <a href="https://www.iproat.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/iproat-01.png" alt="IPROAT LOGO" />
                </div>
              </a>

              <a href="https://ieeemadras.org/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/ieee-02.png" alt="IEEE-madras-section LOGO" />
                </div>
              </a>

              <a href="https://eventopia.in/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/eventopia.png" alt="GIT-HUB LOGO" />
                </div>
              </a>

              <a href="https://insforge.dev/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/insforge.png" alt="insforge LOGO" />
                </div>
              </a>

            </div>
          </div>

          {/*  Silver Partners  */}
          <div className="partners-sponsor-section partners-silver">
            <div className="partners-section-title">
              <h3 className="partners-silver-title">SILVER SPONSORS</h3>
            </div>
            <div className="partners-flex">

              <a href="https://ethindia2024.devfolio.co/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/ETH - india.png" alt="ETHINDIA LOGO" />
                </div>
              </a>

              <a href="https://www.risein.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/rise-in.png" alt="rise-in LOGO" />
                </div>
              </a>

              <a href="https://aptosnetwork.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/aptos.png" alt="aptos LOGO" />
                </div>
              </a>

              <a href="https://navan.ai/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/navan-ai-logo.png" alt="navan-ai LOGO" />
                </div>
              </a>

              <a href="https://www.skool.com/autom8-plus-by-navanai-4544" target="_blank"
                className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/navan-ai-community.png" alt="navan-ai LOGO" />
                </div>
              </a>

              <a href="https://beeceptor.com?utm_source=hackathon&utm_campaign=pec_chennai" target="_blank"
                className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/beeceptor-logo.png" alt="beeceptor LOGO" />
                </div>
              </a>

              <a href="https://www.interviewcake.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/INTERVIEW-CAKE.png" alt="INTERVIEW-CAKE LOGO" />
                </div>
              </a>

              <a href="https://requestly.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/requestly_logo.png" alt="Requestly_LOGO" />
                </div>
              </a>

            </div>
          </div>



          {/*  Bronze Partners  */}
          <div className="partners-sponsor-section partners-bronze">
            <div className="partners-section-title">
              <h3 className="partners-bronze-title">BRONZE SPONSORS</h3>
            </div>
            <div className="partners-flex">

              <a href="https://gemini.google/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/google-gemini-02.png" alt="google-gemini LOGO" />
                </div>
              </a>

              <a href="https://elevenlabs.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/eleven-labs.png" alt="eleven-labs LOGO" />
                </div>
              </a>

              <a href="https://www.digitalocean.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/digital-ocen.png" alt="digital-ocen LOGO" />
                </div>
              </a>

              <a href="https://cloudflare.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/cloud-flare.png" alt="cloud-flare LOGO" />
                </div>
              </a>

              <a href="https://solana.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/solana.png" alt="solana LOGO" />
                </div>
              </a>

              <a href="https://openrouter.ai/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/open-router.png" alt="open-router LOGO" />
                </div>
              </a>

              <a href="https://auth0.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/auth0.png" alt="auth0 LOGO" />
                </div>
              </a>

              <a href="https://balsamiq.com" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/balsamiq.png" alt="balsamiq LOGO" />
                </div>
              </a>

              <a href="https://nordpass.com/" target="_blank" rel="sponsored" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/nord.png" alt="nord LOGO" />
                </div>
              </a>

              <a href="https://nordvpn.com/hackathons" target="_blank" rel="sponsored"
                className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/nordvpn.png" alt="nordvpn LOGO" />
                </div>
              </a>

              <a href="https://saily.com/" target="_blank" rel="sponsored" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/saily(02).png" alt="saily LOGO" />
                </div>
              </a>

              <a href="https://incogni.com/" target="_blank" rel="sponsored" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/incogni.png" alt="incogni LOGO" />
                </div>
              </a>

              <a href="https://artofproblemsolving.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/AOPS LOGO.png" alt="AOPS LOGO" />
                </div>
              </a>

              <a href="https://nexos.ai/" target="_blank" rel="sponsored" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/nexosai(1).jpg" alt="nexosai LOGO" />
                </div>
              </a>

              <a href="https://nordprotect.com/" target="_blank" rel="sponsored" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/nordprotect-(1).jpg" alt="nordprotect LOGO" />
                </div>
              </a>

              <a href="https://trikaya.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/trikaya.png" alt="trikaya LOGO" />
                </div>
              </a>

              <a href="https://trikaya.io/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/beetlx.png" alt="beetlx LOGO" />
                </div>
              </a>

              <a href="https://interviewbuddy.net/?srsltid=AfmBOoqTSPHc4ymlXWuZhXtvhmKgFLQPbrEqMw-EuZfg35QfV257jcMb"
                target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/interview-buddy.png" alt="interview-buddy LOGO" />
                </div>
              </a>

              <a href="https://gen.xyz/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/xyz-logo.png" alt="xyz LOGO" />
                </div>
              </a>

              <a href="https://www.slido.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/slido-green-02.png" alt="slido LOGO" />
                </div>
              </a>

              <a href="http://rootsprouthub.com" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/boot-spourt logo.png" alt="slido LOGO" />
                </div>
              </a>

              <a href="http://hyrup.in/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/hyrup-05.png" alt="hyrup LOGO" />
                </div>
              </a>

              <a href="https://www.1000vibes.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/1000-vibes.png" alt="1000-vibes LOGO" />
                </div>
              </a>

              <a href="https://certopus.com/" target="_blank" className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/sponsers/cetropus.jpeg" alt="Certopus LOGO" />
                </div>
              </a>

            </div>

            <div className="partners-flex" style={{ marginTop: "2rem" }}>

            </div>
          </div>

          {/*  internship  Partners  */}
          <div className="partners-sponsor-section partners-silver">
            <div className="partners-section-title">
              <h3 className="partners-silver-title">INTERNSHIP PARTNER</h3>
            </div>
            <div className="internship">
              <div>
                <a href="https://altruistyinnovation.com/" target="_blank" className="partners-item cursor-target">
                  <div className="partners-logo">
                    <img src="./assets/sponsers/altruisty-logo.png" alt="altruisty LOGO" />
                  </div>
                </a>
              </div>
              <div>
                <a href="https://www.theblueprintai.com/" target="_blank" className="partners-item cursor-target">
                  <div className="partners-logo">
                    <img src="./assets/sponsers/blueprint.png" alt="Blueprint_AI LOGO" />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/*  Gaming  Partners  */}
          <div className="partners-sponsor-section partners-silver">
            <div className="partners-section-title">
              <h3 className="partners-silver-title">GAMING PARTNER</h3>
            </div>
            <div className="partners-flex">
              <a href="https://play.google.com/store/apps/details?id=com.spinnow.casual" target="_blank"
                className="partners-item cursor-target">
                <div className="partners-logo">
                  <img src="./assets/gaming-partners/spin-now.png" alt="spinnow LOGO" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/*  Community Partners  */}
        <div className="partners-community">
          <div className="partners-section-title">
            <h3 className="partners-community-title">COMMUNITY PARTNERS</h3>
          </div>
          <div className="partners-carousel-container">
            <section className="partners-carousel-section">

              <div className="partners-carousel-row partners-carousel-row-1">
                <div className="partners-carousel-track">


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/avishkaar.aitam?igsh=MXRvZ3NpMDhhZms3bg==" target="_blank">
                      <img src="./assets/community partners/avishkaar-logo.png" alt="avishkaar LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/gdgoncampus-snscollegeofengineering/" target="_blank">
                      <img src="./assets/community partners/chatrapathi-sivaji-university.png"
                        alt="chatrapathi-sivaji-university LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-chennai-institute-of-technology-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/cit-chennai.png" alt="cit-chennai LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-coimbatore-institute-of-technology-coimbatore-india/"
                      target="_blank">
                      <img src="./assets/community partners/CIT-COIMBATORE-LOGO.png" alt="CIT-COIMBATORE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.ieee.org/" target="_blank">
                      <img src="./assets/community partners/IEEE-logo.png" alt="IEEE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="" target="_blank">
                      <img src="./assets/community partners/computer-society.png" alt="computer-society LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://community.cncf.io/dashboard/kubernetes-madurai/home" target="_blank">
                      <img src="./assets/community partners/CNCF-LOGO.png" alt="CNCF LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/codekrafterssrm.rmp?igsh=Znkyb2NzNnEydGF1&utm_source=qr"
                      target="_blank">
                      <img src="./assets/community partners/CODE-CRAFTERS(2).png" alt="CODE-CRAFTERS LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://developerstudents.club/" target="_blank">
                      <img src="./assets/community partners/DSC-SRM-RMP LOGO.png" alt="DSC-SRM-RMP LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdggecpalakkad?igsh=MWhlbTRvNXpxM2wzNQ==" target="_blank">
                      <img src="./assets/community partners/GEC-PALAKKAD-LOGO.png" alt="GEC-PALAKKAD LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/nitandhra_graphic_cafe?igsh=OWY0eDBzZnd4OHJx" target="_blank">
                      <img src="./assets/community partners/GRAPHIC-CAFE(2).jpg" alt="GRAPHIC-CAFE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-guru-nanak-dev-university-amritsar-india/"
                      target="_blank">
                      <img src="./assets/community partners/GURU NAYAR LOGO.png" alt="GURU NAYAR LOGO" />
                    </a>
                  </div>


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-gayatri-vidya-parishad-college-of-engineering-visakhapatnam-india/"
                      target="_blank">
                      <img src="./assets/community partners/GVPCE-LOGO.png" alt="GVPCE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-iilm-university-greater-noida-india/"
                      target="_blank">
                      <img src="./assets/community partners/iilm-university.png" alt="iilm-university LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.indiandataclub.com/" target="_blank">
                      <img src="./assets/community partners/indian-data-club.png" alt="indian-data-club LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://linktr.ee/gdg_oc_paavai" target="_blank">
                      <img src="./assets/community partners/PAAVAI LOGO.png" alt="PAAVAI LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://spec.nith.ac.in" target="_blank">
                      <img src="./assets/community partners/SPEC-NIT-LOGO.png" alt="SPEC-NIT-LOGO LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdg_on_campus_srgec" target="_blank">
                      <img src="./assets/community partners/srgec(gudlavalleru).png" alt="srgec(gudlavalleru) LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.ssncodingclub.site" target="_blank">
                      <img src="./assets/community partners/ssn-logo.png" alt="ssn LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-venkateswara-college-of-engineering-tirupati-india/"
                      target="_blank">
                      <img src="./assets/community partners/SVCE-LOGO.png" alt="SVCE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-university-of-petroleum-and-energy-studies-dehradun-india/"
                      target="_blank">
                      <img src="./assets/community partners/UNIVERSITY-PETROLEUM-LOGO.png"
                        alt="UNIVERSITY-PETROLEUM LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://linktr.ee/theelites.in" target="_blank">
                      <img src="./assets/community partners/7-ELITES.png" alt="7-ELITES LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-vellore-institute-of-technology-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/gdg-vit-chennai.png" alt="gdg-vit-chennai" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://makeaton.in" target="_blank">
                      <img src="./assets/community partners/make-a-ton_logo.png" alt="make-a-ton LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://makeaton.in" target="_blank">
                      <img src="./assets/community partners/merge-hub.png" alt="make-a-ton LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://studlyf.in/home" target="_blank">
                      <img src="./assets/community partners/studlyf-logo.png" alt="studlyf LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/codeonjvmchennai" target="_blank">
                      <img src="./assets/community partners/code-on-jvm.png" alt="code-on-jvm LOGO" />
                    </a>
                  </div>
                
{/* DUPLICATE FOR INFINITE SCROLL */}


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/avishkaar.aitam?igsh=MXRvZ3NpMDhhZms3bg==" target="_blank">
                      <img src="./assets/community partners/avishkaar-logo.png" alt="avishkaar LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/gdgoncampus-snscollegeofengineering/" target="_blank">
                      <img src="./assets/community partners/chatrapathi-sivaji-university.png"
                        alt="chatrapathi-sivaji-university LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-chennai-institute-of-technology-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/cit-chennai.png" alt="cit-chennai LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-coimbatore-institute-of-technology-coimbatore-india/"
                      target="_blank">
                      <img src="./assets/community partners/CIT-COIMBATORE-LOGO.png" alt="CIT-COIMBATORE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.ieee.org/" target="_blank">
                      <img src="./assets/community partners/IEEE-logo.png" alt="IEEE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="" target="_blank">
                      <img src="./assets/community partners/computer-society.png" alt="computer-society LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://community.cncf.io/dashboard/kubernetes-madurai/home" target="_blank">
                      <img src="./assets/community partners/CNCF-LOGO.png" alt="CNCF LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/codekrafterssrm.rmp?igsh=Znkyb2NzNnEydGF1&utm_source=qr"
                      target="_blank">
                      <img src="./assets/community partners/CODE-CRAFTERS(2).png" alt="CODE-CRAFTERS LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://developerstudents.club/" target="_blank">
                      <img src="./assets/community partners/DSC-SRM-RMP LOGO.png" alt="DSC-SRM-RMP LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdggecpalakkad?igsh=MWhlbTRvNXpxM2wzNQ==" target="_blank">
                      <img src="./assets/community partners/GEC-PALAKKAD-LOGO.png" alt="GEC-PALAKKAD LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/nitandhra_graphic_cafe?igsh=OWY0eDBzZnd4OHJx" target="_blank">
                      <img src="./assets/community partners/GRAPHIC-CAFE(2).jpg" alt="GRAPHIC-CAFE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-guru-nanak-dev-university-amritsar-india/"
                      target="_blank">
                      <img src="./assets/community partners/GURU NAYAR LOGO.png" alt="GURU NAYAR LOGO" />
                    </a>
                  </div>


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-gayatri-vidya-parishad-college-of-engineering-visakhapatnam-india/"
                      target="_blank">
                      <img src="./assets/community partners/GVPCE-LOGO.png" alt="GVPCE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-iilm-university-greater-noida-india/"
                      target="_blank">
                      <img src="./assets/community partners/iilm-university.png" alt="iilm-university LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.indiandataclub.com/" target="_blank">
                      <img src="./assets/community partners/indian-data-club.png" alt="indian-data-club LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://linktr.ee/gdg_oc_paavai" target="_blank">
                      <img src="./assets/community partners/PAAVAI LOGO.png" alt="PAAVAI LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://spec.nith.ac.in" target="_blank">
                      <img src="./assets/community partners/SPEC-NIT-LOGO.png" alt="SPEC-NIT-LOGO LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdg_on_campus_srgec" target="_blank">
                      <img src="./assets/community partners/srgec(gudlavalleru).png" alt="srgec(gudlavalleru) LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.ssncodingclub.site" target="_blank">
                      <img src="./assets/community partners/ssn-logo.png" alt="ssn LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-venkateswara-college-of-engineering-tirupati-india/"
                      target="_blank">
                      <img src="./assets/community partners/SVCE-LOGO.png" alt="SVCE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-university-of-petroleum-and-energy-studies-dehradun-india/"
                      target="_blank">
                      <img src="./assets/community partners/UNIVERSITY-PETROLEUM-LOGO.png"
                        alt="UNIVERSITY-PETROLEUM LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://linktr.ee/theelites.in" target="_blank">
                      <img src="./assets/community partners/7-ELITES.png" alt="7-ELITES LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-vellore-institute-of-technology-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/gdg-vit-chennai.png" alt="gdg-vit-chennai" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://makeaton.in" target="_blank">
                      <img src="./assets/community partners/make-a-ton_logo.png" alt="make-a-ton LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="http://makeaton.in" target="_blank">
                      <img src="./assets/community partners/merge-hub.png" alt="make-a-ton LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://studlyf.in/home" target="_blank">
                      <img src="./assets/community partners/studlyf-logo.png" alt="studlyf LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/codeonjvmchennai" target="_blank">
                      <img src="./assets/community partners/code-on-jvm.png" alt="code-on-jvm LOGO" />
                    </a>
                  </div>
                </div>
              </div>


              <div className="partners-carousel-row partners-carousel-row-2">
                <div className="partners-carousel-track">



                  <div className="partners-carousel-item cursor-target">
                    <a href="linkedin.com/company/start-the-up/" target="_blank">
                      <img src="./assets/community partners/START-THE-UP.png" alt="START-THE-UP LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.codeneurax.in/" target="_blank">
                      <img src="./assets/community partners/CODENEURAX.png" alt="CODENEURAX LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/d3community" target="_blank">
                      <img src="./assets/community partners/D3 LOGO.png" alt="D3 LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="LinkedIn: https://www.linkedin.com/company/e-cell-vjit/" target="_blank">
                      <img src="./assets/community partners/E-VJIT.png" alt="E-VJIT LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-eshwar-college-of-engineering-coimbatore-india/"
                      target="_blank">
                      <img src="./assets/community partners/ESHWARI COE LOGO.png" alt="ESHWARI COE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://fresources.tech/" target="_blank">
                      <img src="./assets/community partners/FRESOURCES.png" alt="FRESOURCES LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-gla-university-mathura-india/" target="_blank">
                      <img src="./assets/community partners/GLA-UNIVERSITY LOGO.png" alt="GLA-UNIVERSITY LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/intellexa-rec/" target="_blank">
                      <img src="./assets/community partners/INTELLEXA-02.png" alt="INTELLEXA LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdgoncampus.rcciit/" target="_blank">
                      <img src="./assets/community partners/RCC-IOT.png" alt="RCC-IOT LOGO" />
                    </a>
                  </div>


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/sdc-cit/" target="_blank">
                      <img src="./assets/community partners/SDC-CIT-COIMBATORE.png" alt="SDC-CIT-COIMBATORE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-venkateswara-college-of-engineering-tirupati-india/"
                      target="_blank">
                      <img src="./assets/community partners/SVCE-TIRUPATHI.png" alt="SVCE-TIRUPATHI LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-kalasalingam-academy-of-research-education-krishnankoil-india-presents-swoc-an-introduction-to-open-source-contribution/"
                      target="_blank">
                      <img src="./assets/community partners/SWOC.png" alt="SWOC LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="ascentcircle.web.app" target="_blank">
                      <img src="./assets/community partners/THE-ASCENT-CIRCLE.png" alt="THE-ASCENT-CIRCLET LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/thestudentspot" target="_blank">
                      <img src="./assets/community partners/THE-STUDENT-SPOT.png" alt="THE-STUDENT-SPOT LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/codesapiens" target="_blank">
                      <img src="./assets/community partners/CODESAPIENS LOGO.png" alt="CODESAPIENS LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/sparktechaihub?igsh=MWh3ajVmZjE1YnRsaw==" target="_blank">
                      <img src="./assets/community partners/SPARK-TECH LOGO.png" alt="SPARK-TECH LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://community.fabric.microsoft.com/t5/Fabric-User-Groups/ct-p/fbc_usergroups"
                      target="_blank">
                      <img src="./assets/community partners/microsoft-fabric-user-groups.png"
                        alt="microsoft-fabric-user-groups LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://thedevarmy.com/" target="_blank">
                      <img src="./assets/community partners/the-dev-army.png" alt="the-dev-army LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://tamboobaba.com/" target="_blank">
                      <img src="./assets/community partners/tamboo-baba.png" alt="tamboo-baba LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-jeppiaar-engineering-college-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/gdg-jeppiar.png" alt="gdg-JEC" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://awscc.dev" target="_blank">
                      <img src="./assets/community partners/aws-club-sharda-university.png"
                        alt="aws-club-sharda-university" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/hackcbs/" target="_blank">
                      <img src="./assets/community partners/hack-cbs_logo.png" alt="HACK-CBS" />
                    </a>
                  </div>

                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-g-h-raisoni-college-of-engineering-nagpur-india/"
                      target="_blank">
                      <img src="./assets/community partners/GHRCE-NAGPUR.png" alt="GHRCE-NAGPUR LOGO" />
                    </a>
                  </div>

                
{/* DUPLICATE FOR INFINITE SCROLL */}



                  <div className="partners-carousel-item cursor-target">
                    <a href="linkedin.com/company/start-the-up/" target="_blank">
                      <img src="./assets/community partners/START-THE-UP.png" alt="START-THE-UP LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.codeneurax.in/" target="_blank">
                      <img src="./assets/community partners/CODENEURAX.png" alt="CODENEURAX LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/d3community" target="_blank">
                      <img src="./assets/community partners/D3 LOGO.png" alt="D3 LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="LinkedIn: https://www.linkedin.com/company/e-cell-vjit/" target="_blank">
                      <img src="./assets/community partners/E-VJIT.png" alt="E-VJIT LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-eshwar-college-of-engineering-coimbatore-india/"
                      target="_blank">
                      <img src="./assets/community partners/ESHWARI COE LOGO.png" alt="ESHWARI COE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://fresources.tech/" target="_blank">
                      <img src="./assets/community partners/FRESOURCES.png" alt="FRESOURCES LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-gla-university-mathura-india/" target="_blank">
                      <img src="./assets/community partners/GLA-UNIVERSITY LOGO.png" alt="GLA-UNIVERSITY LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/intellexa-rec/" target="_blank">
                      <img src="./assets/community partners/INTELLEXA-02.png" alt="INTELLEXA LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/gdgoncampus.rcciit/" target="_blank">
                      <img src="./assets/community partners/RCC-IOT.png" alt="RCC-IOT LOGO" />
                    </a>
                  </div>


                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/sdc-cit/" target="_blank">
                      <img src="./assets/community partners/SDC-CIT-COIMBATORE.png" alt="SDC-CIT-COIMBATORE LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-sri-venkateswara-college-of-engineering-tirupati-india/"
                      target="_blank">
                      <img src="./assets/community partners/SVCE-TIRUPATHI.png" alt="SVCE-TIRUPATHI LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/events/details/google-gdg-on-campus-kalasalingam-academy-of-research-education-krishnankoil-india-presents-swoc-an-introduction-to-open-source-contribution/"
                      target="_blank">
                      <img src="./assets/community partners/SWOC.png" alt="SWOC LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="ascentcircle.web.app" target="_blank">
                      <img src="./assets/community partners/THE-ASCENT-CIRCLE.png" alt="THE-ASCENT-CIRCLET LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/thestudentspot" target="_blank">
                      <img src="./assets/community partners/THE-STUDENT-SPOT.png" alt="THE-STUDENT-SPOT LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://bento.me/codesapiens" target="_blank">
                      <img src="./assets/community partners/CODESAPIENS LOGO.png" alt="CODESAPIENS LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.instagram.com/sparktechaihub?igsh=MWh3ajVmZjE1YnRsaw==" target="_blank">
                      <img src="./assets/community partners/SPARK-TECH LOGO.png" alt="SPARK-TECH LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://community.fabric.microsoft.com/t5/Fabric-User-Groups/ct-p/fbc_usergroups"
                      target="_blank">
                      <img src="./assets/community partners/microsoft-fabric-user-groups.png"
                        alt="microsoft-fabric-user-groups LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://thedevarmy.com/" target="_blank">
                      <img src="./assets/community partners/the-dev-army.png" alt="the-dev-army LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://tamboobaba.com/" target="_blank">
                      <img src="./assets/community partners/tamboo-baba.png" alt="tamboo-baba LOGO" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-jeppiaar-engineering-college-chennai-india/"
                      target="_blank">
                      <img src="./assets/community partners/gdg-jeppiar.png" alt="gdg-JEC" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://awscc.dev" target="_blank">
                      <img src="./assets/community partners/aws-club-sharda-university.png"
                        alt="aws-club-sharda-university" />
                    </a>
                  </div>
                  <div className="partners-carousel-item cursor-target">
                    <a href="https://www.linkedin.com/company/hackcbs/" target="_blank">
                      <img src="./assets/community partners/hack-cbs_logo.png" alt="HACK-CBS" />
                    </a>
                  </div>

                  <div className="partners-carousel-item cursor-target">
                    <a href="https://gdg.community.dev/gdg-on-campus-g-h-raisoni-college-of-engineering-nagpur-india/"
                      target="_blank">
                      <img src="./assets/community partners/GHRCE-NAGPUR.png" alt="GHRCE-NAGPUR LOGO" />
                    </a>
                  </div>

                </div>
              </div>
            </section>
          </div>
        </div>

        {/*  Call to Action  */}
        <div className="partners-cta">
          <div className="partners-cta-card">
            <div className="partners-cta-content">
              <h3 className="partners-cta-title">Ready to Join Our Mission?</h3>
              <p className="partners-cta-description">
                Be part of the most exciting hackathon in the region. Let's
                create something extraordinary together and shape the future of
                technology.
              </p>
              <div className="partners-cta-buttons">
                <a href="/assets/deck/Pec Hacks 3.0 Sponsorship Deck new.pdf" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <button className="partners-cta-button cursor-target" >
                    View Sponsorship Deck
                  </button>
                </a>
              </div>
              <div className="partners-contact-info">
                <p className="partners-contact-text">
                  Contact us:
                  <a href="mailto:team@pechacks.org" className="partners-contact-email cursor-target">team@pechacks.org</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/*  Teams Section  */}
    <section id="teams" className="teams-section">
      <div className="section-heading">
        <h1 className="heading-shadow">OUR TEAM</h1>
        <h2 className="heading-small">
          <div>
            <div>O</div>
          </div>
          <div>
            <div>U</div>
          </div>
          <div>
            <div>R</div>
          </div>
          <div>
            <div style={{ width: "20px" }}></div>
          </div>
          <div>
            <div>T</div>
          </div>
          <div>
            <div>E</div>
          </div>
          <div>
            <div>A</div>
          </div>
          <div>
            <div>M</div>
          </div>
        </h2>
      </div>

      <div className="teamss-container">
        {/*  Row 1: 1 card  */}
        <div className="teamss-row teamss-row-1">
          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/Anuradha_afhvd8.png" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Dr D Anuradha</h3>
                  <p className="teamss__profession">Lead Organiser</p>
                </div>

                <div className="teamss__button" id="teamss-btn-1" onClick={() => toggleTeamMenu(1)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 1 ? 'teamss-show-social' : ''}`} id="teamss-social-1">
                <a href="mailto:csbshod@panimalar.ac.in" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>

                <a href="https://www.linkedin.com/in/anuradhadurairaj/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/*  Row 2: 4 cards  */}
        <div className="teamss-row teamss-row-4">
          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/bharanivelan.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Bharanivelan J</h3>
                  <p className="teamss__profession">Event Director</p>
                </div>

                <div className="teamss__button" id="teamss-btn-2" onClick={() => toggleTeamMenu(2)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 2 ? 'teamss-show-social' : ''}`} id="teamss-social-2">
                <a href="mailto:bharani01072005@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Bharanivelan" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/bharanivelan-j/" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/keshni-akka-02.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Keshni B</h3>
                  <p className="teamss__profession">Event Director</p>
                </div>

                <div className="teamss__button" id="teamss-btn-3" onClick={() => toggleTeamMenu(3)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 3 ? 'teamss-show-social' : ''}`} id="teamss-social-3">
                <a href="mailto:keshnin0529@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Kesh1486" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/keshni-naidu-614146244/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/Sarath_Kumaran_P_nuesxt.jpeg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Sarath Kumaran P</h3>
                  <p className="teamss__profession">Tech Lead</p>
                </div>

                <div className="teamss__button" id="teamss-btn-5" onClick={() => toggleTeamMenu(5)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 5 ? 'teamss-show-social' : ''}`} id="teamss-social-5">
                <a href="mailto:sarathkumaran490@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/p-sarath-kumaran" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/p-sarath-kumaran" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/PRAVEEN-02.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Praveen M</h3>
                  <p className="teamss__profession">Outreach head</p>
                </div>

                <div className="teamss__button" id="teamss-btn-4" onClick={() => toggleTeamMenu(4)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 4 ? 'teamss-show-social' : ''}`} id="teamss-social-4">
                <a href="mailto:praveenm191004@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Praveenm1910" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/praveen-m-919650255/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/*  Row 3: 4 cards  */}
        <div className="teamss-row teamss-row-4">
          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/IMG_4121.PNG" alt="Profile Picture" className="teamss__img" />
                <div className="teamss__data">
                  <h3 className="teamss__name">Aakash M</h3>
                  <p className="teamss__profession">Media Head</p>
                </div>

                <div className="teamss__button" id="teamss-btn-7" onClick={() => toggleTeamMenu(7)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 7 ? 'teamss-show-social' : ''}`} id="teamss-social-7">
                <a href="mailto:aakash2022cb290@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/ASH252004" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/aakash-m-5854a3317" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/rexx.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Alen Rex T</h3>
                  <p className="teamss__profession">Editorial Head</p>
                </div>

                <div className="teamss__button" id="teamss-btn-6" onClick={() => toggleTeamMenu(6)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 6 ? 'teamss-show-social' : ''}`} id="teamss-social-6">
                <a href="mailto:alenrex42@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/alenrex-t" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/alen-rex-70130227a/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/gopika-01.JPG" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Gopika V</h3>
                  <p className="teamss__profession">Outreach</p>
                </div>

                <div className="teamss__button" id="teamss-btn-12" onClick={() => toggleTeamMenu(12)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 12 ? 'teamss-show-social' : ''}`} id="teamss-social-12">
                <a href="mailto:gopika0431@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Gopika-v-web" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/gopika-v-429924316/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/hem-kumar-01.jpg" alt="Profile Picture" className="teamss__img" />
                <div className="teamss__data">
                  <h3 className="teamss__name">Hemkumar N</h3>
                  <p className="teamss__profession">Web Ops</p>
                </div>

                <div className="teamss__button" id="teamss-btn-10" onClick={() => toggleTeamMenu(10)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 10 ? 'teamss-show-social' : ''}`} id="teamss-social-10">
                <a href="mailto:hem07042006@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Hem1234567" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/hemkumar-n-1522672a0/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/*  Row 4: 4 cards  */}
        <div className="teamss-row teamss-row-4">
          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/nancy_up.jpeg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Nancy <div>Margaret B</div>
                  </h3>
                  <p className="teamss__profession">Sponsorship</p>
                </div>

                <div className="teamss__button" id="teamss-btn-8" onClick={() => toggleTeamMenu(8)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 8 ? 'teamss-show-social' : ''}`} id="teamss-social-8">
                <a href="mailto:nancymargaret13@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Nancy-Margaret-13" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/nancymargaret/" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/Rohit.png" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Rohit M</h3>
                  <p className="teamss__profession">Design & Media</p>
                </div>

                <div className="teamss__button" id="teamss-btn-9" onClick={() => toggleTeamMenu(9)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 9 ? 'teamss-show-social' : ''}`} id="teamss-social-9">
                <a href="mailto:rohitmuralidaran@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Rohit232006" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="http://www.linkedin.com/in/rohit-m-084670330" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/surya.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Surya R M</h3>
                  <p className="teamss__profession">Hospitality</p>
                </div>

                <div className="teamss__button" id="teamss-btn-13" onClick={() => toggleTeamMenu(13)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 13 ? 'teamss-show-social' : ''}`} id="teamss-social-13">
                <a href="mailto:suryarm.06@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/suryarm-06" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/surya-r-m-25ab16326/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>

          <div className="teamss">
            <div className="teamss__card">
              <div className="teamss__content">
                <img src="./assets/teams/vignesh.jpg" alt="Profile Picture" className="teamss__img" />

                <div className="teamss__data">
                  <h3 className="teamss__name">Vignesh R</h3>
                  <p className="teamss__profession">Web Ops</p>
                </div>

                <div className="teamss__button" id="teamss-btn-11" onClick={() => toggleTeamMenu(11)}>
                  <i className="ri-menu-line teamss__menu cursor-target"></i>
                  <i className="ri-close-large-line teamss__close cursor-target"></i>
                </div>
              </div>

              <div className={`teamss__social ${activeTeamMenu === 11 ? 'teamss-show-social' : ''}`} id="teamss-social-11">
                <a href="mailto:vignesh2262006@gmail.com" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-mail-line"></i></span>
                </a>
                <a href="https://github.com/Unknowns-007" target="_blank" className="teamss__link cursor-target"
                  rel="noopener noreferrer">
                  <span><i className="ri-github-line"></i></span>
                </a>
                <a href="https://www.linkedin.com/in/vignesh-r-7727582b7/" target="_blank"
                  className="teamss__link cursor-target" rel="noopener noreferrer">
                  <span><i className="ri-linkedin-box-line"></i></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    </>
  );
};

export default Partners;

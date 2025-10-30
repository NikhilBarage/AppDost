function Footer() {
    return(
        <section className="contact">

            <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Contact & Locations</h2>
            <ul>
            <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:contact@appdost.in">contact@appdost.in</a>,{" "}
                <a href="mailto:hr@appdost.in">hr@appdost.in</a>
            </li>
            <li>
                <strong>Phone:</strong>{" "}
                <a href="tel:+917635075422">+91 76350 75422</a>,{" "}
                <a href="tel:+911169290750">+91 11 6929 0750</a>
            </li>
            <li>
                <strong>Offices:</strong> HQ – Patna, Motihari, Banka
            </li>
            </ul>
            
      </section>
    );
}


export default Footer;
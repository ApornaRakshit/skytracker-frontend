import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaWhatsapp,
  } from 'react-icons/fa'
  
  const socialLinks = [
    {
      icon: FaFacebookF,
      name: 'Facebook',
    },
    {
      icon: FaInstagram,
      name: 'Instagram',
    },
    {
      icon: FaYoutube,
      name: 'YouTube',
    },
    {
      icon: FaWhatsapp,
      name: 'WhatsApp',
    },
  ]
  
  function SocialLinks() {
    return (
      <div className="social-links">
  
        {socialLinks.map((item) => {
          const Icon = item.icon
  
          return (
            <div
              key={item.name}
              className="social-icon"
              title={item.name}
              aria-label={item.name}
            >
              <Icon size={21} />
            </div>
          )
        })}
  
      </div>
    )
  }
  
  export default SocialLinks
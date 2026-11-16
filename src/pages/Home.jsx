import { Link } from 'react-router-dom';
import profileImg from '../assets/profile.jpg';
import SkillCard from '../components/ui/SkillCard';
import TimelineItem from '../components/ui/TimelineItem';
import ContactCard from '../components/ui/ContactCard';
import { skillsData, experienceData } from '../data/data';

const homeContactCards = [
  { id: 'email', color: 'blue', label: 'ელ-ფოსტა', value: 'dito.merebashvili@example.com', href: 'mailto:dito.merebashvili@example.com' },
  { id: 'phone', color: 'green', label: 'ტელეფონი', value: '+995 555 00 00 00', href: 'tel:+995555000000' },
  { id: 'location', color: 'yellow', label: 'მდებარეობა', value: 'თბილისი, საქართველო', href: null },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero / About Section with Modern Split Layout */}
      <section id="about" className="card card-blue">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-10 py-1">
          {/* Bio text column */}
          <div className="flex-1 flex flex-col gap-4 text-left">
            <h2 className="section-title section-title-blue text-2xl md:text-3xl font-bold text-slate-900 pb-2 relative">
              გამარჯობა, მე ვარ დიტო! 👋
            </h2>
            <div className="flex flex-col gap-3 text-slate-700 leading-relaxed text-base">
              <p>
                მე ვარ <strong>15 წლის დამწყები AI და ვებ-დეველოპერი</strong> თბილისიდან.
                ვსწავლობ პროგრამირებას ბოლო 2 წელია და განსაკუთრებით მიყვარს ხელოვნური ინტელექტისა
                და ვებ-ტექნოლოგიების გაერთიანება საინტერესო პროექტებში.
              </p>
              <p>
                ჩემი მიზანია გავხდე <strong>ფულ-სტეკ AI დეველოპერი</strong> — ვინც ერთნაირად კარგად
                ფლობს frontend-ს, backend-ს და AI ინტეგრაციას. ამჟამად ვსწავლობ React-ს, Python-ს და
                სხვადასხვა AI API-ებს.
              </p>
              <p>
                თავისუფალ დროს ვკითხულობ ტექნიკურ წიგნებს, ვაკეთებ პეტ-პროექტებს და
                ვმონაწილეობ ონლაინ ჰაკათონებში.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <Link to="/about" className="btn btn-blue inline-flex items-center gap-2">
                მეტი ჩემს შესახებ &rarr;
              </Link>
              <Link to="/contact" className="btn btn-outline-blue inline-flex items-center gap-2">
                დამიკავშირდით
              </Link>
            </div>
          </div>

          {/* Profile photo showcase */}
          <div className="flex flex-col items-center flex-shrink-0 self-center md:self-start">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-blue-500 via-indigo-400 to-emerald-400 rounded-full blur-md opacity-50 group-hover:opacity-85 transition duration-500"></div>
              <img
                src={profileImg}
                alt="დიტო მერებაშვილი"
                className="relative profile-avatar w-44 h-44 md:w-52 md:h-52 rounded-full object-cover border-4 border-white shadow-2xl transition-all duration-300 group-hover:scale-105"
              />
            </div>
            <p className="profile-caption mt-3 text-xs sm:text-sm text-slate-500 font-medium italic text-center">
              დიტო მერებაშვილი — 15 წლის, დეველოპერი
            </p>
          </div>
        </div>
      </section>

      {/* 2. Skills Section */}
      <section id="skills" className="card card-green">
        <h2 className="section-title section-title-green">ჩემი უნარები</h2>
        <p className="section-desc">
          ქვემოთ მოცემულია ჩემი ძირითადი ტექნოლოგიური სფეროები და ინსტრუმენტები:
        </p>
        <ul className="skills-grid grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {skillsData.map(skill => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </ul>
      </section>

      {/* 3. Experience Section */}
      <section id="experience" className="card card-yellow">
        <h2 className="section-title section-title-yellow">განათლება და გამოცდილება</h2>
        <div className="timeline-container">
          {experienceData.map(item => (
            <TimelineItem key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* 4. Projects Section */}
      <section id="projects" className="card card-purple">
        <h2 className="section-title section-title-purple">ჩემი პროექტები</h2>
        <p className="section-desc">
          Mobile-First მიდგომა: 375px რეზოლუციაზე ერთი სვეტი, უფრო ფართო ეკრანზე (md: 768px+) ბარათები
          გვერდიგვერდ:
        </p>

        <div className="projects flex flex-col md:flex-row gap-6 my-6">
          <div className="card card-blue flex-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            <h3 className="text-xl font-bold text-slate-900 mb-2">სასწავლო დღიური</h3>
            <p className="text-slate-600 leading-relaxed">იდეა: საიტი, სადაც კვირის სასწავლო მიზნებს შევინახავ.</p>
          </div>
          <div className="card card-purple flex-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            <h3 className="text-xl font-bold text-slate-900 mb-2">წიგნების სია</h3>
            <p className="text-slate-600 leading-relaxed">იდეა: აპლიკაცია ჩემი საყვარელი წიგნებისთვის.</p>
          </div>
        </div>

        <p className="mt-2">
          <Link to="/projects" className="btn btn-blue inline-flex items-center gap-2">
            👉 ყველა პროექტის ნახვა &rarr;
          </Link>
        </p>
      </section>

      {/* 5. Contact Section */}
      <section id="contact" className="card card-blue">
        <h2 className="section-title section-title-blue">დამიკავშირდით</h2>
        <p className="section-desc">
          თუ გაქვთ საინტერესო იდეა, შემოთავაზება ან გსურთ ერთობლივი პროექტის გაკეთება, მომწერეთ:
        </p>

        <address className="contact-grid contact-grid-3 grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 not-italic">
          {homeContactCards.map(card => (
            <ContactCard key={card.id} {...card} isCompact={true} />
          ))}
        </address>

        <form action="#" method="post" className="contact-form">
          <fieldset className="form-fieldset">
            <legend className="form-legend">მოგვწერეთ შეტყობინება</legend>

            <div className="form-group">
              <label htmlFor="name" className="form-label">თქვენი სახელი:</label>
              <input type="text" id="name" name="name" className="form-input" required placeholder="მაგ: გიორგი" />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">ელ-ფოსტა:</label>
              <input type="email" id="email" name="email" className="form-input" required placeholder="name@example.com" />
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">ტელეფონის ნომერი:</label>
              <input type="tel" id="phone" name="phone" className="form-input" placeholder="+995 5xx xx xx xx" />
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">თემა:</label>
              <input type="text" id="subject" name="subject" className="form-input" required placeholder="პროექტის შესახებ" />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">შეტყობინება:</label>
              <textarea id="message" name="message" rows="5" className="form-textarea" required placeholder="დაწერეთ თქვენი შეტყობინება..."></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-blue">შეტყობინების გაგზავნა</button>
              <button type="reset" className="btn btn-reset">გასუფთავება</button>
            </div>
          </fieldset>
        </form>
      </section>
    </>
  );
}

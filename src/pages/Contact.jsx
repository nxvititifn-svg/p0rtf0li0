import ContactCard from '../components/ui/ContactCard';
import { contactInfoData } from '../data/data';

export default function Contact() {
  return (
    <>
      {/* 1. Contact Details Section */}
      <section id="contact-details" className="card card-blue bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-blue text-2xl font-bold text-slate-900 pb-2 relative">
          საკონტაქტო ინფორმაცია
        </h2>
        <p className="section-desc text-slate-700 leading-relaxed">
          გაქვთ შეკითხვა, იდეა ან გსურთ თანამშრომლობა სასკოლო/საგანმანათლებლო პროექტზე? 
          შეგიძლიათ პირდაპირ დამიკავშირდეთ:
        </p>

        <address className="contact-grid contact-grid-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 my-6 not-italic">
          {contactInfoData.map(card => (
            <ContactCard key={card.id} {...card} isCompact={false} />
          ))}
        </address>
      </section>

      {/* 2. Contact Form Section */}
      <section id="form-section" className="card card-green bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-all">
        <h2 className="section-title section-title-green text-2xl font-bold text-slate-900 pb-2 relative">
          საკონტაქტო ფორმა
        </h2>
        <p className="section-desc text-slate-700 leading-relaxed">
          გთხოვთ შეავსოთ ფორმა და მე აუცილებლად გიპასუხებთ:
        </p>

        <form action="#" method="post" className="contact-form mt-6">
          <fieldset className="form-fieldset border border-slate-200 rounded-2xl p-6 md:p-8 bg-white shadow-sm">
            <legend className="form-legend font-bold text-blue-600 px-4 py-1 bg-blue-50 border border-blue-200 rounded-full">
              მოგვწერეთ შეტყობინება
            </legend>

            <div className="form-group mb-5 flex flex-col gap-2">
              <label htmlFor="name" className="form-label font-semibold text-slate-900">
                თქვენი სახელი და გვარი: *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input w-full p-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="მაგ: გიორგი ბერიძე"
              />
            </div>

            <div className="form-group mb-5 flex flex-col gap-2">
              <label htmlFor="email" className="form-label font-semibold text-slate-900">
                ელ-ფოსტის მისამართი: *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input w-full p-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="name@example.com"
              />
            </div>

            <div className="form-group mb-5 flex flex-col gap-2">
              <label htmlFor="phone" className="form-label font-semibold text-slate-900">
                ტელეფონის ნომერი:
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-input w-full p-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+995 5xx xx xx xx"
              />
            </div>

            <div className="form-group mb-5 flex flex-col gap-2">
              <label htmlFor="topic" className="form-label font-semibold text-slate-900">
                მიმართულება / თემა: *
              </label>
              <select
                id="topic"
                name="topic"
                className="form-select w-full p-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                defaultValue=""
              >
                <option value="" disabled>აირჩიეთ თემა...</option>
                <option value="project">ერთობლივი AI/ვებ პროექტი</option>
                <option value="question">კითხვა ტექნოლოგიების შესახებ</option>
                <option value="hackathon">ჰაკათონში ან ოლიმპიადაში მონაწილეობა</option>
                <option value="other">სხვა საკითხი</option>
              </select>
            </div>

            <div className="form-group mb-5 flex flex-col gap-2">
              <label htmlFor="message" className="form-label font-semibold text-slate-900">
                შეტყობინება: *
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                className="form-textarea w-full p-3 border border-slate-200 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                placeholder="დაწერეთ თქვენი შეტყობინება აქ..."
              ></textarea>
            </div>

            <div className="form-checkbox-group flex items-center gap-3 my-4">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                className="form-checkbox w-4 h-4 text-blue-600 rounded"
                required
              />
              <label htmlFor="consent" className="form-checkbox-label text-sm text-slate-700 cursor-pointer">
                ვადასტურებ, რომ შეყვანილი მონაცემები სწორია
              </label>
            </div>

            <div className="form-actions flex items-center gap-4 flex-wrap mt-6">
              <button
                type="submit"
                className="btn btn-blue px-6 py-2.5 rounded-full font-semibold shadow-md"
              >
                შეტყობინების გაგზავნა
              </button>
              <button
                type="reset"
                className="btn btn-reset px-6 py-2.5 rounded-full font-semibold border border-slate-200"
              >
                ფორმის გასუფთავება
              </button>
            </div>
          </fieldset>
        </form>
      </section>
    </>
  );
}

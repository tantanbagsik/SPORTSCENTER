import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

const Reservation = () => {
  const [searchParams] = useSearchParams();
  const preselectSport = searchParams.get("sport") || "";

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    sport: preselectSport,
    court: "",
    date: "",
    time: "",
    duration: "1",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sports = [
    { name: "basketball", label: "Basketball", price: 300 },
    { name: "volleyball", label: "Volleyball", price: 250 },
    { name: "badminton", label: "Badminton", price: 200 },
    { name: "table-tennis", label: "Table Tennis", price: 150 },
    { name: "futsal", label: "Futsal", price: 350 },
    { name: "swimming", label: "Swimming", price: 150 },
    { name: "fitness-gym", label: "Fitness Gym", price: 100 },
    { name: "dance-studio", label: "Dance Studio", price: 200 },
  ];

  const selectedSport = sports.find((s) => s.name === form.sport);
  const totalPrice = selectedSport ? selectedSport.price * parseInt(form.duration || 1) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reservation submitted:", form);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-10">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-check-circle text-green-500 text-4xl"></i>
            </div>
            <h2 className="text-3xl font-heading font-bold text-primary mb-4">
              Reservation Sent!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking with 3D&S Sports Center. We will contact you
              within 24 hours to confirm your reservation.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold text-primary mb-2">Reservation Summary</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>Sport:</strong> {selectedSport?.label}</p>
                <p><strong>Date:</strong> {form.date}</p>
                <p><strong>Time:</strong> {form.time}</p>
                <p><strong>Duration:</strong> {form.duration} hour(s)</p>
                <p><strong>Name:</strong> {form.name}</p>
                <p><strong>Total:</strong> ₱{totalPrice}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setForm({
                  sport: "",
                  court: "",
                  date: "",
                  time: "",
                  duration: "1",
                  name: "",
                  email: "",
                  phone: "",
                  notes: "",
                });
              }}
              className="btn-primary"
            >
              Make Another Reservation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Book a Court
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Reserve your preferred sports facility. Fill out the form below and
            we'll confirm your booking.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center">
            {[
              { num: 1, label: "Sport & Date" },
              { num: 2, label: "Personal Info" },
              { num: 3, label: "Confirmation" },
            ].map((s) => (
              <div key={s.num} className="flex items-center">
                <div className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      step >= s.num
                        ? "bg-secondary text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step > s.num ? <i className="fas fa-check"></i> : s.num}
                  </div>
                  <span
                    className={`ml-2 font-medium text-sm hidden sm:block ${
                      step >= s.num ? "text-primary" : "text-gray-400"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {s.num < 3 && (
                  <div
                    className={`w-12 sm:w-24 h-1 mx-2 rounded ${
                      step > s.num ? "bg-secondary" : "bg-gray-200"
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Sport & Date */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-heading font-bold text-primary mb-6">
                  Select Sport & Schedule
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Choose Sport
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {sports.map((s) => (
                        <button
                          type="button"
                          key={s.name}
                          onClick={() => setForm({ ...form, sport: s.name })}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${
                            form.sport === s.name
                              ? "border-secondary bg-secondary/5 text-secondary"
                              : "border-gray-200 hover:border-gray-300 text-gray-600"
                          }`}
                        >
                          <div className="text-lg font-bold">{s.label}</div>
                          <div className="text-sm mt-1">₱{s.price}/hr</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {form.sport && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Time
                        </label>
                        <select
                          name="time"
                          value={form.time}
                          onChange={handleChange}
                          required
                          className="input-field"
                        >
                          <option value="">Select time</option>
                          {Array.from({ length: 15 }, (_, i) => i + 6).map((h) => (
                            <option key={h} value={`${h.toString().padStart(2, "0")}:00`}>
                              {h.toString().padStart(2, "0")}:00
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Duration (hours)
                        </label>
                        <select
                          name="duration"
                          value={form.duration}
                          onChange={handleChange}
                          className="input-field"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => (
                            <option key={h} value={h}>
                              {h} hour{h > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!form.sport || !form.date || !form.time}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next Step
                    <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Personal Info */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-heading font-bold text-primary mb-6">
                  Personal Information
                </h2>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="Juan dela Cruz"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="juan@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="+63 912 345 6789"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Special Requests / Notes
                    </label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows="3"
                      className="input-field resize-none"
                      placeholder="Any special requests, additional equipment needed, etc."
                    ></textarea>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <button type="button" onClick={prevStep} className="btn-outline">
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back
                  </button>
                  <button type="button" onClick={nextStep} className="btn-primary">
                    Review Booking
                    <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-heading font-bold text-primary mb-6">
                  Confirm Your Reservation
                </h2>

                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="font-bold text-primary text-lg mb-4">Booking Summary</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Sport</p>
                      <p className="font-semibold">{selectedSport?.label}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-semibold">{form.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Time</p>
                      <p className="font-semibold">{form.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-semibold">{form.duration} hour(s)</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-semibold">{form.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-semibold">{form.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold">{form.phone}</p>
                    </div>
                    <div className="bg-secondary/10 rounded-lg p-3">
                      <p className="text-sm text-gray-500">Total Price</p>
                      <p className="font-bold text-secondary text-xl">₱{totalPrice}</p>
                    </div>
                  </div>
                  {form.notes && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm text-gray-500">Special Requests</p>
                      <p className="font-semibold">{form.notes}</p>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg mb-6 text-sm">
                  <i className="fas fa-info-circle mr-2"></i>
                  By submitting this reservation, you agree to our terms and
                  conditions. We will contact you within 24 hours to confirm.
                </div>

                <div className="flex justify-between">
                  <button type="button" onClick={prevStep} className="btn-outline">
                    <i className="fas fa-arrow-left mr-2"></i>
                    Edit Details
                  </button>
                  <button type="submit" className="btn-secondary">
                    <i className="fas fa-check mr-2"></i>
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default Reservation;

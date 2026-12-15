import { useLocation } from "react-router-dom";
import AppointmentWizard from "../components/forms/appointment/AppointmentWizard";
import { DiagonalAccent } from "../components/common/Decorative";
import { images } from "../data/images";

export default function Appointments() {
  const location = useLocation();

  return (
    <section className="relative overflow-hidden bg-brand-navy py-10 sm:py-14">
      <img
        src={images.heroWorkshop}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-navy/90 to-brand-navy" />
      <DiagonalAccent className="-left-24 -top-24 opacity-50" />
      <DiagonalAccent className="-right-24 bottom-[-120px] rotate-180 opacity-40" />

      <div className="container-px relative mx-auto max-w-6xl">
        <AppointmentWizard initialValues={location.state} />
      </div>
    </section>
  );
}

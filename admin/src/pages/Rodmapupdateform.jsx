import React from "react";
import { useParams } from "react-router-dom";
import RoadmapUpdateForm from "../components/forms/RoadmapUpdateForm.jsx";

const font = 'Instrument Sans, sans-serif';

const Rodmapupdateform = () => {
  const { id } = useParams();

  return (
    <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
      <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">
        <RoadmapUpdateForm id={id} />
      </div>
    </div>
  );
};

export default Rodmapupdateform;
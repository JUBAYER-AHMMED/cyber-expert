/* eslint-disable react/prop-types */
import { useEffect } from "react";

function ApiFetch({ setExperts }) {
  useEffect(() => {
    fetch("/data/expert.json")
      .then((res) => res.json())
      .then((data) => setExperts(data));
  }, [setExperts]);

  return null;
}

export default ApiFetch;
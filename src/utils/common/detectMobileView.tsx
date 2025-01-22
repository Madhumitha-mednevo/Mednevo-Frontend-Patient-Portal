import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setMobileView } from "../../redux/slices/utils";

const useDetectMobileView = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const updateView = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      dispatch(setMobileView(isMobile));
    };

    // Initial check
    updateView();

    // Listen for resize events
    window.addEventListener("resize", updateView);

    // Cleanup
    return () => {
      window.removeEventListener("resize", updateView);
    };
  }, [dispatch]);
};

export default useDetectMobileView;

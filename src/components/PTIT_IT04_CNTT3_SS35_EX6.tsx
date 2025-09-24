import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setLanguage } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX6";
import type {  Language } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX6";

const LanguageSwitcher = () => {
  const dispatch = useAppDispatch();
  const lang = useAppSelector((state) => state.language.current);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setLanguage(e.target.value as Language));
  };

  return (
    <div style={{ margin: "20px" }}>
      <select value={lang} onChange={handleChange}>
        <option value="vi">Vietnamese</option>
        <option value="en">English</option>
      </select>

      <h2 style={{ marginTop: "20px" }}>
        {lang === "vi" ? "Học viện Rikkei" : "Rikkei Academy"}
      </h2>
    </div>
  );
};

export default LanguageSwitcher;

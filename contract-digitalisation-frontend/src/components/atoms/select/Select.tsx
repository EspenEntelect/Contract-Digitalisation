import "./Select.css";
import { useEffect, useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import { useDashboardCTX } from "../../../providers/dashboardProvider";
import type { SelectMenuOption } from "../../../models/UI/SelectOption";

type SelectProps = {
  name: string;
  title: string;
  options: SelectMenuOption[];
  onFilter: (event: any) => void;
};
const SelectField: React.FC<SelectProps> = ({
  name,
  title,
  options,
  onFilter,
}) => {
  const [value, setValue] = useState("");
  const { filter } = useDashboardCTX();

  useEffect(() => {
    const filters = Object.entries(filter).filter(([_, v]) => v !== "");
    if (filters.length === 0 && value !== "") {
      setValue("");
    }
  }, [filter]);

  const handleChange = (event: SelectChangeEvent) => {
    setValue(event.target.value);
    onFilter(event);
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} fullWidth size="small">
      <InputLabel id="demo-select-small-label">{title}</InputLabel>
      <Select
        name={name}
        fullWidth
        labelId="demo-select-small-label"
        className="select-menu-item"
        value={value}
        label={name}
        onChange={handleChange}
      >
        {!options || options.length === 0 ? (
          <MenuItem value="">
            <em>No Data</em>
          </MenuItem>
        ) : null}
        {options && (
          <MenuItem value="">
            <em>All</em>
          </MenuItem>
        )}
        {options &&
          options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              <em>{option.label}</em>
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  );
};

export default SelectField;

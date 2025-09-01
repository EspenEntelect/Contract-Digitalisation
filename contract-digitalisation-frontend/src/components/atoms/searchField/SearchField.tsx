import "./SearchField.css";
import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";

type SearchFieldProps = {
  onFilter: (event: React.KeyboardEvent<HTMLInputElement>) => void;
};

const SearchField: React.FC<SearchFieldProps> = ({ onFilter }) => {
  return (
    <Box
      id="search-field-container"
      sx={{ display: "flex", alignItems: "flex-end", height: 20 }}
    >
      <SearchIcon sx={{ color: "var(--secondary-colour)" }} />
      <TextField
        id="search-field"
        name="searchString"
        label="Search..."
        variant="standard"
        onKeyUp={onFilter}
      />
    </Box>
  );
};

export default SearchField;

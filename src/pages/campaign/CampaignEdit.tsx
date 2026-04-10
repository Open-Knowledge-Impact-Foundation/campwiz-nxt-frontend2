import { Autocomplete, FormControlLabel, TextField, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

// TEMP local state (instead of props)
const campaign = {
  name: "",
  language: "commons",
  startDate: new Date().toISOString(),
  endDate: new Date().toISOString(),
  coordinators: [],
  description: "",
  rules: "",
  isPublic: false,
};

const loading = false;
const disabled = false;
const disableOnPrivate = false;
const initialCampaignCreate = { isPublic: true };

const dispatch = (data: any) => {
  console.log("update:", data);
};

const t = (key: string) => key;

export default function CampaignEdit() {
  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>Edit Campaign</h2>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <TextField
          label={t("campaign.name")}
          variant="outlined"
          sx={{ mb: 2, width: "100%" }}
          onChange={(e) => dispatch({ name: e.target.value })}
          value={campaign.name}
          disabled={loading || disabled}
        />

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
          <Autocomplete
            options={["commons"]}
            renderInput={(params) => <TextField {...params} label={t("campaign.wikiProject")} />}
            sx={{ width: { xs: "100%", sm: "40%" }, mb: 1 }}
            value={campaign.language}
            onChange={(e, value) => dispatch({ language: value })}
            disabled={loading || disabled}
          />

          <DatePicker
            onChange={(date) => dispatch({ startDate: date?.toISOString() })}
            value={dayjs(campaign.startDate)}
            sx={{ width: { xs: "100%", sm: "27%" }, mb: 1 }}
            label={t("campaign.startDate")}
          />

          <DatePicker
            onChange={(date) => dispatch({ endDate: date?.toISOString() })}
            value={dayjs(campaign.endDate)}
            sx={{ width: { xs: "100%", sm: "27%" }, mb: 1 }}
            label={t("campaign.endDate")}
          />
        </div>

        {/* Removed UserInput temporarily */}

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 10 }}>
          <TextField
            label={t("campaign.description")}
            sx={{ mb: 1, width: { xs: "100%", sm: "49%" } }}
            onChange={(e) => dispatch({ description: e.target.value })}
            value={campaign.description}
            multiline
            minRows={4}
          />

          <TextField
            label={t("campaign.rules")}
            sx={{ mb: 1, width: { xs: "100%", sm: "49%" } }}
            onChange={(e) => dispatch({ rules: e.target.value })}
            value={campaign.rules}
            multiline
            minRows={4}
          />
        </div>

        <FormControlLabel
          control={
            <Checkbox
              checked={campaign.isPublic}
              onChange={(e) => dispatch({ isPublic: e.target.checked })}
            />
          }
          sx={{ my: 2 }}
          label={<Typography>{t("campaign.publicVisibilityDisclaimer")}</Typography>}
        />
      </LocalizationProvider>
    </div>
  );
}
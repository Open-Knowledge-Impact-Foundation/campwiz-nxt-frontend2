import React, { useReducer, useState } from "react";
import { Autocomplete, FormControlLabel, TextField } from "@mui/material";
import CheckBox from "@mui/material/Checkbox";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { t } from "i18next";

dayjs.extend(utc);

type CampaignCreate = {
  name: string;
  language: string | null;
  startDate: string | null;
  endDate: string | null;
  coordinators: string;
  description: string;
  rules: string;
  isPublic: boolean;
};

const initialCampaignCreate: CampaignCreate = {
  name: "",
  language: "commons",
  startDate: null,
  endDate: null,
  coordinators: "",
  description: "",
  rules: "",
  isPublic: true,
};

const campaignReducer = (
  state: CampaignCreate,
  update: Partial<CampaignCreate>
): CampaignCreate => ({
  ...state,
  ...update,
});

const CampaignEdit = () => {
  const [campaign, dispatch] = useReducer(campaignReducer, initialCampaignCreate);
  const [loading] = useState(false);
  const disabled = false;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TextField
        label={t("campaign.name")}
        variant="outlined"
        sx={{ mb: 2, width: "100%" }}
        onChange={(e) => dispatch({ name: e.target.value })}
        value={campaign.name}
        disabled={loading || disabled}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <Autocomplete
          options={["commons"]}
          renderInput={(params) => (
            <TextField {...params} label={t("campaign.wikiProject")} />
          )}
          value={campaign.language}
          onChange={(_, value) => dispatch({ language: value })}
          sx={{ minWidth: 220 }}
        />

        <DatePicker
          label={t("campaign.startDate")}
          value={campaign.startDate ? dayjs(campaign.startDate) : null}
          onChange={(date) =>
            dispatch({ startDate: date ? date.toISOString() : null })
          }
        />

        <DatePicker
          label={t("campaign.endDate")}
          value={campaign.endDate ? dayjs(campaign.endDate) : null}
          onChange={(date) =>
            dispatch({ endDate: date ? date.toISOString() : null })
          }
        />
      </div>

      <TextField
        label={t("campaign.coordinators")}
        value={campaign.coordinators}
        onChange={(e) => dispatch({ coordinators: e.target.value })}
        sx={{ mt: 2, width: "100%" }}
      />

      <TextField
        label={t("campaign.description")}
        value={campaign.description}
        onChange={(e) => dispatch({ description: e.target.value })}
        multiline
        minRows={3}
        sx={{ mt: 2, width: "100%" }}
      />

      <TextField
        label={t("campaign.rules")}
        value={campaign.rules}
        onChange={(e) => dispatch({ rules: e.target.value })}
        multiline
        minRows={3}
        sx={{ mt: 2, width: "100%" }}
      />

      <FormControlLabel
        control={
          <CheckBox
            checked={campaign.isPublic}
            onChange={(e) => dispatch({ isPublic: e.target.checked })}
          />
        }
        label={t("campaign.publicVisibilityDisclaimer")}
      />
    </LocalizationProvider>
  );
};

export default CampaignEdit;
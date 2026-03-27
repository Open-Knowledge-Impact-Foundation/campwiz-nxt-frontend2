import { type CampaignCreate } from "@/types/campaign/create";
import { Autocomplete, FormControlLabel, TextField, Typography } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import utc from "dayjs/plugin/utc";
import dayjs, { Dayjs } from "dayjs";
import type { ActionDispatch } from "react";
import CheckBox from "@mui/material/Checkbox";
import type { TFunction } from "i18next";

// TEMP fallback UserInput
const UserInput = ({
  value,
  onChange,
  label,
}: {
  value?: string;
  onChange: (val: string) => void;
  label: string;
}) => {
  return (
    <TextField
      label={label}
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      sx={{ mb: 2 }}
    />
  );
};

dayjs.extend(utc);

type Props = CampaignCreate & {
  dispatch: ActionDispatch<[Partial<CampaignCreate>]>;
  loading: boolean;
  disabled?: boolean;
  disableOnPrivate?: boolean;
  t: TFunction;
};

const CampaignEdit = ({
  dispatch,
  loading,
  disabled = false,
  disableOnPrivate = false,
  t,
  ...campaign
}: Props) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TextField
        label={t("campaign.name")}
        variant="outlined"
        sx={{ mb: 2, width: "100%" }}
        onChange={(e) => dispatch({ name: e.target.value })}
        value={campaign.name || ""}
        disabled={loading || disabled}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: 10 }}>
        <Autocomplete
          options={["commons"]}
          renderInput={(params) => (
            <TextField {...params} label={t("campaign.wikiProject")} />
          )}
          sx={{ flex: 1, minWidth: "200px" }}
          value={campaign.language || ""}
          onChange={(_, value) => dispatch({ language: value as string })}
          disabled={loading || disabled}
        />

        <DatePicker
          onChange={(date: Dayjs | null) =>
            dispatch({ startDate: date ? date.toISOString() : "" })
          }
          value={campaign.startDate ? dayjs(campaign.startDate) : null}
          label={t("campaign.startDate")}
          disabled={loading || disabled}
        />

        <DatePicker
          onChange={(date: Dayjs | null) =>
            dispatch({ endDate: date ? date.toISOString() : "" })
          }
          value={campaign.endDate ? dayjs(campaign.endDate) : null}
          label={t("campaign.endDate")}
          disabled={loading || disabled}
        />
      </div>

      <UserInput
        value={campaign.coordinators}
        onChange={(coordinators) => dispatch({ coordinators })}
        label={t("campaign.coordinators")}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <TextField
          label={t("campaign.description")}
          sx={{ flex: 1, minWidth: "250px" }}
          onChange={(e) => dispatch({ description: e.target.value })}
          value={campaign.description || ""}
          multiline
          minRows={4}
        />

        <TextField
          label={t("campaign.rules")}
          sx={{ flex: 1, minWidth: "250px" }}
          onChange={(e) => dispatch({ rules: e.target.value })}
          value={campaign.rules || ""}
          multiline
          minRows={4}
        />
      </div>

      <FormControlLabel
        control={
          <CheckBox
            checked={campaign.isPublic || false}
            onChange={(e) => dispatch({ isPublic: e.target.checked })}
          />
        }
        // ✅ FIXED BUG HERE
        disabled={disableOnPrivate && !campaign?.isPublic}
        label={
          <Typography>
            {t("campaign.publicVisibilityDisclaimer")}
          </Typography>
        }
      />
    </LocalizationProvider>
  );
};

export default CampaignEdit;
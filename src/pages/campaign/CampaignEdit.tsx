import React from 'react';
import { 
  Autocomplete, 
  FormControlLabel, 
  TextField, 
  Typography, 
  Checkbox 
} from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useTranslation } from 'react-i18next';
import UserInput from '../../pages/user/UserInput'; 
import { type CampaignCreate } from '../../types/campaign/create';

dayjs.extend(utc);

type CampaignEditProps = Omit<CampaignCreate, 'status' | 'projectId' | 'image' | 'campaignType'> & {
  dispatch: (update: Partial<CampaignCreate>) => void;
  loading: boolean;
  disabled?: boolean;
  disableOnPrivate?: boolean;
}

const CampaignEdit: React.FC<CampaignEditProps> = ({ 
  dispatch, 
  loading, 
  disabled = false, 
  disableOnPrivate = false, 
  ...campaign 
}) => {
  const { t } = useTranslation();

  const getDateValue = (dateString: string | undefined) => {
    if (!dateString) return null;
    const d = dayjs(dateString);
    return d.isValid() ? d : null;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <TextField
        label={t('campaign.name')}
        variant="outlined"
        sx={{ mb: 2, width: '100%' }}
        onChange={(e) => dispatch({ name: e.target.value })}
        value={campaign.name || ''}
        disabled={loading || disabled}
      />
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10, gap: 8 }}>
        <Autocomplete<string>
          options={['commons']}
          renderInput={(params) => (
            <TextField {...params} label={t('campaign.wikiProject')} variant="outlined" />
          )}
          sx={{ width: { xs: '100%', sm: '40%' }, mb: 1 }}
          value={campaign.language || null}
          onChange={(_, value) => {
            dispatch({ language: value || '' });
          }}
          disabled={loading || disabled}
          isOptionEqualToValue={(option, val) => option === val}
        />
        
        <DatePicker
          onChange={(date: Dayjs | null) => dispatch({ startDate: date?.toISOString() || '' })}
          value={getDateValue(campaign.startDate)}
          sx={{ width: { xs: '100%', sm: '27%' }, mb: 1 }}
          label={t('campaign.startDate')}
          disabled={loading || disabled}
        />
        
        <DatePicker
          onChange={(date: Dayjs | null) => dispatch({ endDate: date?.toISOString() || '' })}
          value={getDateValue(campaign.endDate)}
          sx={{ width: { xs: '100%', sm: '27%' }, mb: 1 }}
          label={t('campaign.endDate')}
          disabled={loading || disabled}
        />
      </div>

      <UserInput
        value={campaign.coordinators || []}
        onChange={(coordinators: string[]) => dispatch({ coordinators })}
        label={t('campaign.coordinators')}
        disabled={loading || disabled}
        sx={{ mb: 2 }}
      />
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
        <TextField
          label={t('campaign.description')}
          variant="outlined"
          sx={{ mb: 1, width: { xs: '100%', sm: '49%' } }}
          onChange={(e) => dispatch({ description: e.target.value })}
          value={campaign.description || ''}
          multiline
          minRows={4}
          disabled={loading || disabled}
        />
        <TextField
          label={t('campaign.rules')}
          variant="outlined"
          sx={{ mb: 1, width: { xs: '100%', sm: '49%' } }}
          onChange={(e) => dispatch({ rules: e.target.value })}
          value={campaign.rules || ''}
          multiline
          minRows={4}
          disabled={loading || disabled}
        />
      </div>
      
      <FormControlLabel
        control={
          <Checkbox
            checked={!!campaign.isPublic}
            onChange={(e) => dispatch({ isPublic: e.target.checked })}
            disabled={loading || disabled}
          />
        }
        disabled={disableOnPrivate && !campaign.isPublic}
        sx={{ my: 2 }}
        label={
          <Typography variant="body1" color="textSecondary">
            {t('campaign.publicVisibilityDisclaimer')}
          </Typography>
        }
      />
    </LocalizationProvider>
  );
};

export default CampaignEdit;
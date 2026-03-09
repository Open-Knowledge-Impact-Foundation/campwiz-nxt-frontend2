import { Autocomplete, TextField, CircularProgress } from "@mui/material";
import { useState, useEffect } from "react";
import useSWR from "swr";

type WikimediaUsername = string;

interface UserInputProps {
    value: WikimediaUsername[];
    onChange: (users: WikimediaUsername[]) => void;
    label: string;
    allowList?: WikimediaUsername[];
    disabled?: boolean;
    sx?: { [key: string]: unknown };
}

interface WikimediaApiResponse {
    query?: {
        allusers?: { name: string }[];
    };
}

const BASE_URL = "https://commons.wikimedia.org/w/api.php?action=query&list=allusers&aulimit=10&format=json&origin=*";

const UserInput = (props: UserInputProps) => {
    const [inputValue, setInputValue] = useState<string>('');
    const [debouncedInput, setDebouncedInput] = useState(inputValue);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedInput(inputValue);
        }, 300);
        return () => clearTimeout(handler);
    }, [inputValue]);

    const fetchUrl = debouncedInput.trim() === '' 
        ? null 
        : `${BASE_URL}&auprefix=${encodeURIComponent(debouncedInput.trim())}`;

    const fetcher = async (url: string): Promise<WikimediaUsername[]> => {
        if (props.allowList && props.allowList.length > 0) {
            return props.allowList;
        }

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: WikimediaApiResponse = await response.json();
            return data?.query?.allusers?.map(user => user.name) ?? [];
        } catch (error) {
            console.error("Failed to fetch users from Wikimedia:", error);
            return [];
        }
    };

    const { data: options, isLoading, error } = useSWR<WikimediaUsername[]>(
        fetchUrl, 
        fetcher, 
        {
            revalidateOnFocus: false,
            revalidateOnReconnect: false,
            keepPreviousData: true,
        }
    );

    return (
        <Autocomplete
            multiple
            id={props.label}
            options={options || props.allowList || []}
            getOptionLabel={(option) => option}
            filterSelectedOptions
            value={props.value}
            disabled={props.disabled}
            loading={isLoading}
            onChange={(_, updatedUsers) => props.onChange(updatedUsers)}
            sx={{ mb: 1, ...(props.sx || {}) }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    variant="outlined"
                    label={props.label}
                    placeholder={isLoading ? "Recherche en cours..." : props.label}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <>
                                {isLoading ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                            </>
                        ),
                    }}
                    inputProps={{
                        ...params.inputProps,
                        'aria-label': props.label,
                        'aria-busy': isLoading,
                    }}
                />
            )}
            noOptionsText={error ? "Erreur de connexion" : (isLoading ? "Chargement..." : "Aucun utilisateur trouvé")}
        />
    );
};

export default UserInput;
"use client";

import * as React from 'react';
import { Theme, useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { attackMutiplier, types } from './TypeData';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function getStyles(name: string, personName: string[], theme: Theme) {
  return {
    fontWeight: personName.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

const getKeys = (typeList: string[]) => {
  if (typeList == undefined) {
    return <></>
  }
  const obj = attackMutiplier(typeList)
  if (obj == undefined) {
    return <></>
  }
  return (
    <ul>
      {
        Object.entries(obj).map((element: any) => {
          const type = element[0]
          const value = element[1]
          return <li>{type}: {value}</li>
        })
      }
    </ul>
  )

}

export default function MultipleSelect() {
  const theme = useTheme();
  const [typeList, setTypeList] = React.useState<string[]>([]);
  console.log(attackMutiplier(typeList))
  const handleChange = (event: SelectChangeEvent<typeof typeList>) => {
    const {
      target: { value },
    } = event;
    setTypeList(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  return (
    <div>
      <FormControl sx={{ m: 1, width: 500 }}>
        <InputLabel id="demo-multiple-name-label" sx={{ color: "white" }}>Select Pokémon type</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          value={typeList}
          variant='filled'
          onChange={handleChange}
          input={<OutlinedInput sx={{ color: "white" }} label="Select Pokémon type" />}
          MenuProps={MenuProps}
        >
          {types.map((type) => (
            <MenuItem
              key={type.name}
              value={type.name}
              style={getStyles(type.name, typeList, theme)}
            >
              {type.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {getKeys(typeList)}
    </div>
  );
}

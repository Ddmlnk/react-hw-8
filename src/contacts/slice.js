import { createSlice } from '@reduxjs/toolkit';
import { addContact, deleteContact, fetchContacts } from './operations';
import { logOut } from '../auth/operations';

const slice = createSlice({
  name: 'contacts',
  initialState: {
    items: [],
    filter: '',
    isLoading: {
      fetchContacts: false,
      addContact: false,
      deleteContact: false,
    },
    isError: { fetchContacts: false, addContact: false, deleteContact: false },
  },

  extraReducers: (builder) =>
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading.fetchContacts = true;
        state.isError.fetchContacts = false;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.isLoading.fetchContacts = false;
        state.isError.fetchContacts = false;
      })
      .addCase(fetchContacts.rejected, (state) => {
        state.isLoading.fetchContacts = false;
        state.isError.fetchContacts = true;
      })
      .addCase(addContact.pending, (state) => {
        state.isLoading.addContact = true;
        state.isError.addContact = false;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.isError.addContact = false;
        state.isLoading.addContact = false;
      })
      .addCase(addContact.rejected, (state) => {
        state.isLoading.addContact = false;
        state.isError.addContact = true;
      })
      .addCase(deleteContact.pending, (state) => {
        state.isLoading.deleteContact = true;
        state.isError.deleteContact = false;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id,
        );
        state.isLoading.deleteContact = false;
        state.isError.deleteContact = false;
      })
      .addCase(deleteContact.rejected, (state) => {
        state.isError.deleteContact = true;
        state.isLoading.deleteContact = true;
      })
      .addCase(logOut.fulfilled, (state) => {
        state.items = [];
      }),
});

export default slice.reducer;

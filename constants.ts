import { Pet } from './types';

export const MOCK_PETS: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    type: 'Dog',
    breed: 'Golden Retriever',
    age: 5,
    weight: 30,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQd6ETi8ZC_2sKlhF8guTC-_sK_DnDyl1hBEl_nd_PR6rEAG9zS8bWeln82jJyVtEC1wxyeMcLP3gbuydLI1CilsXrZqeIDfrd503glG2gG3k5QWw1piUvSgca6fQo49QZdV0cswuH5WZPuNfYW4Tdbbttbe8QS4ykQdoTy7BwtuP0LG3YINGfAb0ars0FoLZd9YutHswtAhUg_2ZSOYKjNnxGYfxCuNkCyNG7sMhYCVAVi8mq-ktiZ9RLiBzyHa5kJByxx7cH1Q',
    conditions: ['Diabetic'],
    allergies: ['Penicillin'],
    vaccinations: [
      { name: 'Rabies', date: '2023-12-12', expiry: '2024-12-12' },
      { name: 'DHPP', date: '2023-11-05', expiry: '2024-11-05' },
      { name: 'Bordetella', date: '2023-09-01', expiry: '2024-03-01' }
    ]
  },
  {
    id: '2',
    name: 'Bella',
    type: 'Dog',
    breed: 'Bulldog',
    age: 3,
    weight: 22,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP2gGgWscEXbZ_g9SpAmFCmo8kMp0AiWiWUYkf4BEreGqnj8aAqS_1dit57Z7wQDLCuJTEY7s0FaJjD7Np0oz1a7j9HebR-h-ghplGz1fQsJtYNitZhFLEy7PJDCN0FRCTzPMXYvz8QDeUtNpPFZ3GQTNOrCBgrNG_dO1igQZs9RoQkfgeTHnAu463jUNYga6Ml3ZSrNHqW1-6CartJLjbxk4hrhUJHIBez9bgpT7St5FuTq5iO5B9reY5dgMMnvisKqvHnXOwdw',
    conditions: [],
    allergies: [],
    vaccinations: []
  }
];

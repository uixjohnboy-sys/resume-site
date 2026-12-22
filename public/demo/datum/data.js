/* Datum Residential (made-up agency). Listing data and the made-up drive-time table.
   Plans are in metres. x runs left to right, y runs from the back of the house (0) to the street.
   rooms: [name, x, y, w, h]; they tile the footprint exactly (build.mjs checks this).
   footprint: the outside line of the house when it is not a plain rectangle (corner points in order).
   extras: dashed [name, x, y, w, h] (verandahs, decks, carports, porches, courtyards).
   stairs: [x, y, w, h, 'v' | 'h', insideARoom]; doors: { x, y, w, wall: 'h' | 'v', s: 1 | -1 } (s = the way the leaf swings);
   openings: a gap in a wall with no door; windows: { x, y, w, wall } on the outside line.
   upper: a second level drawn beside the first, same keys. north: the way the north arrow points, degrees clockwise from up. */
window.DATUM = {
  suburbs: {
    'Paddington': '4064',
    'Wilston': '4051',
    'Bulimba': '4171',
    'Coorparoo': '4151',
    'Holland Park': '4121',
    'Graceville': '4075'
  },
  /* Made-up Saturday-morning drive minutes between suburbs, written for this demo. Not live traffic. */
  drive: {
    'Paddington|Paddington': 5, 'Paddington|Wilston': 10, 'Paddington|Bulimba': 22, 'Paddington|Coorparoo': 18,
    'Paddington|Holland Park': 22, 'Paddington|Graceville': 18,
    'Wilston|Wilston': 5, 'Wilston|Bulimba': 22, 'Wilston|Coorparoo': 22, 'Wilston|Holland Park': 26, 'Wilston|Graceville': 24,
    'Bulimba|Bulimba': 5, 'Bulimba|Coorparoo': 12, 'Bulimba|Holland Park': 16, 'Bulimba|Graceville': 28,
    'Coorparoo|Coorparoo': 5, 'Coorparoo|Holland Park': 8, 'Coorparoo|Graceville': 20,
    'Holland Park|Holland Park': 5, 'Holland Park|Graceville': 20,
    'Graceville|Graceville': 5
  },
  agents: {
    mk: { name: 'Mara Kellett', area: 'Paddington and Wilston', mobile: '0491 570 156', email: 'mara@datum-residential.example' },
    tf: { name: 'Tom Ferreira', area: 'Bulimba and Coorparoo', mobile: '0491 570 157', email: 'tom@datum-residential.example' },
    lp: { name: 'Lucy Pham', area: 'Holland Park and Graceville', mobile: '0491 570 158', email: 'lucy@datum-residential.example' }
  },
  homes: [
    {
      id: 'h01', no: '01', street: '14 Alvery Street', suburb: 'Paddington', beds: 4, baths: 2, car: 2, land: 607,
      status: 'sale', price: 'Offers over $2,450,000', open: ['09:00', '09:30'], agent: 'mk',
      kind: 'Raised timber Queenslander with a rear kitchen wing', facing: 'Rear deck and living face north-east.',
      levels: 'Single level, raised. Two cars park under the house.',
      north: 315,
      plan: {
        footprint: [[0, 4.6], [4, 4.6], [4, 0], [12.4, 0], [12.4, 4.6], [9.4, 4.6], [9.4, 14.2], [0, 14.2]],
        rooms: [
          ['Kitchen', 4, 0, 3.6, 4.6], ['Living', 7.6, 0, 4.8, 4.6],
          ['Ldry', 0, 4.6, 1.8, 2.6], ['Bath', 1.8, 4.6, 2.2, 2.6], ['Bed 3', 0, 7.2, 4, 3.4], ['Bed 2', 0, 10.6, 4, 3.6],
          ['Hall', 4, 4.6, 1.4, 9.6],
          ['Bed 4', 5.4, 4.6, 4, 3.4], ['Ens', 5.4, 8, 2.2, 2.2], ['Robe', 7.6, 8, 1.8, 2.2], ['Bed 1', 5.4, 10.2, 4, 4]
        ],
        extras: [['Deck', 0, 1, 4, 3.6], ['Verandah', 0, 14.2, 9.4, 2.4]],
        stairs: [[4, 16.6, 1.4, 1.8, 'v']],
        doors: [
          { x: 4.25, y: 14.2, w: 0.9, wall: 'h', s: -1 }, { x: 4, y: 5.3, w: 0.75, wall: 'v', s: -1 },
          { x: 0.5, y: 4.6, w: 0.8, wall: 'h', s: 1 }, { x: 4, y: 7.8, w: 0.82, wall: 'v', s: -1 },
          { x: 4, y: 11.4, w: 0.82, wall: 'v', s: -1 }, { x: 5.4, y: 5.2, w: 0.82, wall: 'v', s: 1 },
          { x: 5.4, y: 11, w: 0.82, wall: 'v', s: 1 }, { x: 5.8, y: 10.2, w: 0.7, wall: 'h', s: -1 },
          { x: 10.2, y: 0, w: 0.9, wall: 'h', s: 1 }, { x: 4, y: 1.4, w: 0.9, wall: 'v', s: 1 }
        ],
        openings: [{ x: 4.1, y: 4.6, w: 1.2, wall: 'h' }, { x: 7.6, y: 0.8, w: 3, wall: 'v' }, { x: 7.9, y: 10.2, w: 1.2, wall: 'h' }],
        windows: [
          { x: 4.6, y: 0, w: 2.2, wall: 'h' }, { x: 12.4, y: 0.8, w: 3, wall: 'v' }, { x: 10, y: 4.6, w: 1.8, wall: 'h' },
          { x: 9.4, y: 5.4, w: 1.8, wall: 'v' }, { x: 9.4, y: 10.8, w: 2.2, wall: 'v' }, { x: 6.2, y: 14.2, w: 2.4, wall: 'h' },
          { x: 0.8, y: 14.2, w: 2.4, wall: 'h' }, { x: 0, y: 11.2, w: 2, wall: 'v' }, { x: 0, y: 8, w: 1.8, wall: 'v' },
          { x: 2.4, y: 4.6, w: 1, wall: 'h' }, { x: 0, y: 5.2, w: 1, wall: 'v' }
        ]
      }
    },
    {
      id: 'h02', no: '02', street: '9 Fennimore Street', suburb: 'Paddington', beds: 2, baths: 1, car: 1, land: 304,
      status: 'sale', price: 'Auction', auctionTime: '10:00 am', open: ['09:45', '10:15'], agent: 'mk',
      kind: 'Worker\u2019s cottage on a narrow block', facing: 'Rear kitchen and deck face north.',
      levels: 'Single level on stumps, high at the back where the block falls away. One car space beside the house.',
      north: 0,
      plan: {
        footprint: [[0, 0], [5.4, 0], [5.4, 3.6], [6.4, 3.6], [6.4, 13.6], [0, 13.6]],
        rooms: [
          ['Kitchen', 0, 0, 3.2, 3.6], ['Bath', 3.2, 0, 2.2, 2.2], ['Ldry', 3.2, 2.2, 2.2, 1.4],
          ['Living', 0, 3.6, 6.4, 3.2], ['Bed 2', 0, 6.8, 5.2, 3.4], ['Bed 1', 0, 10.2, 5.2, 3.4], ['Hall', 5.2, 6.8, 1.2, 6.8]
        ],
        extras: [['Deck', 0, -2.4, 5.4, 2.4], ['Verandah', 0, 13.6, 6.4, 1.8]],
        stairs: [],
        doors: [
          { x: 5.35, y: 13.6, w: 0.85, wall: 'h', s: -1 }, { x: 5.2, y: 11, w: 0.82, wall: 'v', s: -1 },
          { x: 5.2, y: 7.6, w: 0.82, wall: 'v', s: -1 }, { x: 3.6, y: 3.6, w: 0.75, wall: 'h', s: 1 },
          { x: 3.6, y: 2.2, w: 0.7, wall: 'h', s: -1 }, { x: 0.8, y: 0, w: 0.85, wall: 'h', s: 1 }
        ],
        openings: [{ x: 5.25, y: 6.8, w: 1.1, wall: 'h' }, { x: 0.6, y: 3.6, w: 2, wall: 'h' }],
        windows: [
          { x: 1, y: 13.6, w: 3, wall: 'h' }, { x: 0, y: 10.8, w: 1.6, wall: 'v' }, { x: 0, y: 7.6, w: 1.6, wall: 'v' },
          { x: 6.4, y: 4.2, w: 1.8, wall: 'v' }, { x: 0, y: 4.2, w: 1.8, wall: 'v' }, { x: 0, y: 1.6, w: 1.4, wall: 'v' },
          { x: 3.9, y: 0, w: 0.9, wall: 'h' }, { x: 5.4, y: 2.5, w: 0.8, wall: 'v' }
        ]
      }
    },
    {
      id: 'h03', no: '03', street: '7 Brennock Street', suburb: 'Coorparoo', beds: 3, baths: 2, car: 1, land: 405,
      status: 'sale', price: 'Offers over $1,490,000', open: ['10:00', '10:30'], agent: 'tf',
      kind: 'Post-war timber house, renovated', facing: 'Rear living and deck face north.',
      levels: 'Single level, low-set. Carport on the east side.',
      north: 0,
      plan: {
        rooms: [
          ['Kitchen', 0, 0, 4, 5], ['Living', 4, 0, 6.4, 5],
          ['Ldry', 0, 5, 1.6, 2.4], ['Bath', 1.6, 5, 2.4, 2.4], ['Bed 3', 0, 7.4, 4, 3], ['Bed 2', 0, 10.4, 4, 3],
          ['Hall', 4, 5, 1.2, 8.4],
          ['Ens', 5.2, 5, 2.4, 2.2], ['Robe', 7.6, 5, 2.8, 2.2], ['Bed 1', 5.2, 7.2, 5.2, 3.8], ['Study', 5.2, 11, 5.2, 2.4]
        ],
        extras: [['Deck', 4, -3, 6.4, 3], ['Carport', 10.6, 6, 3.2, 6], ['Porch', 3.4, 13.4, 2.4, 1.4]],
        stairs: [],
        doors: [
          { x: 4.15, y: 13.4, w: 0.9, wall: 'h', s: -1 }, { x: 4, y: 5.6, w: 0.75, wall: 'v', s: -1 },
          { x: 0.4, y: 5, w: 0.75, wall: 'h', s: 1 }, { x: 4, y: 8, w: 0.82, wall: 'v', s: -1 },
          { x: 4, y: 11, w: 0.82, wall: 'v', s: -1 }, { x: 5.2, y: 7.8, w: 0.82, wall: 'v', s: 1 },
          { x: 5.2, y: 11.6, w: 0.82, wall: 'v', s: 1 }, { x: 5.6, y: 7.2, w: 0.7, wall: 'h', s: -1 },
          { x: 6.4, y: 0, w: 0.9, wall: 'h', s: 1 }
        ],
        openings: [{ x: 4, y: 1, w: 3, wall: 'v' }, { x: 8, y: 7.2, w: 1.4, wall: 'h' }],
        windows: [
          { x: 0.8, y: 0, w: 2.4, wall: 'h' }, { x: 10.4, y: 1, w: 3, wall: 'v' }, { x: 10.4, y: 7.8, w: 2.4, wall: 'v' },
          { x: 0, y: 8, w: 1.8, wall: 'v' }, { x: 0, y: 11, w: 1.8, wall: 'v' }, { x: 0.8, y: 13.4, w: 2.4, wall: 'h' },
          { x: 6.6, y: 13.4, w: 2.6, wall: 'h' }, { x: 0, y: 5.4, w: 0.9, wall: 'v' }
        ]
      }
    },
    {
      id: 'h04', no: '04', street: '5 Cardale Street', suburb: 'Holland Park', beds: 3, baths: 1, car: 2, land: 607,
      status: 'sale', price: 'Offers over $1,275,000', open: ['10:45', '11:15'], agent: 'lp',
      kind: '1950s brick house on a wide block, original condition', facing: 'Front living and two bedrooms face north.',
      levels: 'Single level, low-set. Tandem carport for two cars.',
      north: 180,
      plan: {
        rooms: [
          ['Kitchen', 0, 0, 4.2, 4], ['Dining', 4.2, 0, 3, 4], ['Living', 0, 4, 7.2, 4.4], ['Hall', 7.2, 0, 1.2, 8.4],
          ['Ldry', 8.4, 0, 1.6, 3.4], ['Bath', 10, 0, 2.2, 3.4], ['Bed 3', 12.2, 0, 3.4, 3.4], ['Hall', 8.4, 3.4, 7.2, 1.2],
          ['Bed 2', 8.4, 4.6, 3.4, 3.8], ['Bed 1', 11.8, 4.6, 3.8, 3.8]
        ],
        extras: [['Landing', 0.2, -1.2, 2, 1.2], ['Porch', 6.4, 8.4, 2.8, 1.4], ['Carport', -3.4, 0.6, 3.2, 7.8]],
        stairs: [],
        doors: [
          { x: 7.35, y: 8.4, w: 0.9, wall: 'h', s: -1 }, { x: 0.6, y: 0, w: 0.85, wall: 'h', s: 1 },
          { x: 8.8, y: 3.4, w: 0.7, wall: 'h', s: -1 }, { x: 10.4, y: 3.4, w: 0.75, wall: 'h', s: -1 },
          { x: 12.6, y: 3.4, w: 0.82, wall: 'h', s: -1 }, { x: 8.8, y: 4.6, w: 0.82, wall: 'h', s: 1 },
          { x: 12.2, y: 4.6, w: 0.82, wall: 'h', s: 1 }
        ],
        openings: [{ x: 7.2, y: 0.6, w: 1, wall: 'v' }, { x: 7.2, y: 5, w: 1.2, wall: 'v' }, { x: 4.2, y: 0.6, w: 2.6, wall: 'v' }, { x: 4.6, y: 4, w: 2.2, wall: 'h' }],
        windows: [
          { x: 0.8, y: 8.4, w: 4.2, wall: 'h' }, { x: 0, y: 4.8, w: 2.6, wall: 'v' }, { x: 0, y: 0.8, w: 2, wall: 'v' },
          { x: 4.8, y: 0, w: 1.8, wall: 'h' }, { x: 9, y: 8.4, w: 2.2, wall: 'h' }, { x: 12.6, y: 8.4, w: 2.2, wall: 'h' },
          { x: 15.6, y: 5.2, w: 2, wall: 'v' }, { x: 15.6, y: 0.8, w: 2, wall: 'v' }, { x: 13, y: 0, w: 1.8, wall: 'h' },
          { x: 10.6, y: 0, w: 1, wall: 'h' }, { x: 8.8, y: 0, w: 0.8, wall: 'h' }, { x: 15.6, y: 3.55, w: 0.9, wall: 'v' }
        ]
      }
    },
    {
      id: 'h05', no: '05', street: '40 Wickstead Street', suburb: 'Graceville', beds: 5, baths: 3, car: 2, land: 810,
      status: 'sale', price: 'Auction', auctionTime: '11:30 am', open: ['11:45', '12:15'], agent: 'lp',
      kind: 'Queenslander, raised and built in underneath', facing: 'Living and rear deck face east-north-east.',
      levels: 'Upper level shown. Lower level: fifth bedroom, third bathroom, rumpus, laundry and a two-car garage.',
      north: 300,
      plan: {
        footprint: [[0, 6], [2, 6], [2, 0], [11.4, 0], [11.4, 16], [0, 16]],
        rooms: [
          ['Kitchen', 2, 0, 3.6, 6], ['Living', 5.6, 0, 5.8, 6],
          ['Bath', 0, 6, 4.8, 2.8], ['Bed 3', 0, 8.8, 4.8, 3.4], ['Bed 4', 0, 12.2, 4.8, 3.8], ['Hall', 4.8, 6, 1.4, 10],
          ['Ens', 6.2, 6, 2.4, 2.6], ['Robe', 8.6, 6, 2.8, 2.6], ['Bed 1', 6.2, 8.6, 5.2, 3.8], ['Bed 2', 6.2, 12.4, 5.2, 3.6]
        ],
        extras: [['Deck', 5.6, -3.2, 5.8, 3.2], ['Verandah', 0, 16, 13.8, 2.4], ['Verandah', 11.4, 6, 2.4, 10]],
        stairs: [[4.8, 18.4, 1.4, 2, 'v']],
        doors: [
          { x: 5.05, y: 16, w: 0.9, wall: 'h', s: -1 }, { x: 4.8, y: 6.5, w: 0.75, wall: 'v', s: -1 },
          { x: 4.8, y: 9.4, w: 0.82, wall: 'v', s: -1 }, { x: 4.8, y: 12.8, w: 0.82, wall: 'v', s: -1 },
          { x: 6.2, y: 9.2, w: 0.82, wall: 'v', s: 1 }, { x: 6.2, y: 13, w: 0.82, wall: 'v', s: 1 },
          { x: 6.6, y: 8.6, w: 0.75, wall: 'h', s: -1 }, { x: 7.4, y: 0, w: 0.9, wall: 'h', s: 1 }
        ],
        openings: [{ x: 4.9, y: 6, w: 1.2, wall: 'h' }, { x: 5.6, y: 0.8, w: 3.4, wall: 'v' }, { x: 9, y: 8.6, w: 1.6, wall: 'h' }],
        windows: [
          { x: 2, y: 0.8, w: 2.4, wall: 'v' }, { x: 11.4, y: 0.8, w: 3, wall: 'v' }, { x: 8.8, y: 0, w: 2, wall: 'h' },
          { x: 0, y: 6.6, w: 1.6, wall: 'v' }, { x: 0, y: 9.4, w: 2, wall: 'v' }, { x: 0, y: 12.8, w: 2, wall: 'v' },
          { x: 0.8, y: 16, w: 3.2, wall: 'h' }, { x: 7.4, y: 16, w: 3, wall: 'h' }, { x: 11.4, y: 13.2, w: 1.8, wall: 'v' },
          { x: 11.4, y: 9.4, w: 2.4, wall: 'v' }
        ]
      }
    },
    {
      id: 'h06', no: '06', street: '22 Halsey Terrace', suburb: 'Bulimba', beds: 4, baths: 3, car: 2, land: 506,
      status: 'sale', price: 'Offers over $2,690,000', open: ['11:30', '12:00'], agent: 'tf',
      kind: 'Two-storey house, built recently', facing: 'Living and alfresco face north, with the pool beyond.',
      levels: 'Ground floor shown. Upper floor: three bedrooms, two bathrooms and a retreat.',
      north: 0,
      plan: {
        footprint: [[0, 0], [13.4, 0], [13.4, 15.6], [6, 15.6], [6, 17.6], [0, 17.6]],
        rooms: [
          ['Living', 0, 0, 7.4, 6.6], ['Kitchen', 7.4, 0, 6, 4.2], ['Pantry', 7.4, 4.2, 2.4, 2.4], ['Ldry', 9.8, 4.2, 3.6, 2.4],
          ['Media', 0, 6.6, 6, 4.8], ['Hall', 6, 6.6, 1.4, 4.8], ['Hall', 7.4, 6.6, 6, 1.2],
          ['Bath', 7.4, 7.8, 2.8, 3.6], ['Stair', 10.2, 7.8, 1.6, 3.6], ['Linen', 11.8, 7.8, 1.6, 3.6],
          ['Garage', 0, 11.4, 6, 6.2], ['Entry', 6, 11.4, 3.4, 4.2], ['Bed 4', 9.4, 11.4, 4, 4.2]
        ],
        extras: [['Alfresco', 0, -3.6, 7.4, 3.6]],
        stairs: [[10.2, 7.8, 1.6, 3.6, 'v', true]],
        doors: [
          { x: 7, y: 15.6, w: 1, wall: 'h', s: -1 }, { x: 6, y: 12.6, w: 0.82, wall: 'v', s: 1 },
          { x: 6, y: 7.4, w: 0.82, wall: 'v', s: -1 }, { x: 7.9, y: 7.8, w: 0.75, wall: 'h', s: 1 },
          { x: 12.2, y: 7.8, w: 0.7, wall: 'h', s: 1 }, { x: 9.4, y: 12, w: 0.82, wall: 'v', s: 1 },
          { x: 10.8, y: 6.6, w: 0.8, wall: 'h', s: -1 }, { x: 5.8, y: 0, w: 0.9, wall: 'h', s: 1 }
        ],
        openings: [{ x: 7.4, y: 0.6, w: 3.2, wall: 'v' }, { x: 6.1, y: 6.6, w: 1.2, wall: 'h' }, { x: 7.6, y: 4.2, w: 1.2, wall: 'h' }, { x: 10.3, y: 7.8, w: 1.4, wall: 'h' }, { x: 6.1, y: 11.4, w: 1.2, wall: 'h' }, { x: 7.4, y: 6.7, w: 1, wall: 'v' }, { x: 0.4, y: 17.6, w: 5.2, wall: 'h' }],
        windows: [
          { x: 0, y: 1, w: 4.6, wall: 'v' }, { x: 1, y: 0, w: 3.6, wall: 'h' }, { x: 0, y: 7.4, w: 3, wall: 'v' },
          { x: 10.2, y: 15.6, w: 2.4, wall: 'h' }, { x: 13.4, y: 12, w: 2.6, wall: 'v' }, { x: 13.4, y: 0.8, w: 2.4, wall: 'v' },
          { x: 9, y: 0, w: 2.6, wall: 'h' }
        ]
      }
    },
    {
      id: 'h07', no: '07', street: '31 Marlow Terrace', suburb: 'Wilston', beds: 3, baths: 1, car: 1, land: 405,
      status: 'contract', price: 'Under contract', open: null, agent: 'mk',
      kind: 'Timber cottage with a sunroom', facing: 'Front verandah faces north-west.',
      levels: 'Single level, raised. One car under the house.',
      north: 225,
      plan: {
        rooms: [
          ['Kitchen', 0, 0, 4, 4.4], ['Living', 4, 0, 6, 4.4],
          ['Ldry', 0, 4.4, 1.6, 2.2], ['Bath', 1.6, 4.4, 2, 2.2], ['Bed 3', 0, 6.6, 3.6, 3], ['Bed 2', 0, 9.6, 3.6, 2.8],
          ['Hall', 3.6, 4.4, 1.2, 8], ['Bed 1', 4.8, 4.4, 5.2, 3.8], ['Sunroom', 4.8, 8.2, 5.2, 4.2]
        ],
        extras: [['Deck', 4, -2.6, 6, 2.6], ['Verandah', 0, 12.4, 10, 2.2]],
        stairs: [[3.6, 14.6, 1.2, 1.8, 'v']],
        doors: [
          { x: 3.75, y: 12.4, w: 0.9, wall: 'h', s: -1 }, { x: 3.6, y: 4.8, w: 0.75, wall: 'v', s: -1 },
          { x: 0.3, y: 4.4, w: 0.75, wall: 'h', s: 1 }, { x: 3.6, y: 7.2, w: 0.82, wall: 'v', s: -1 },
          { x: 3.6, y: 10.2, w: 0.82, wall: 'v', s: -1 }, { x: 4.8, y: 5, w: 0.82, wall: 'v', s: 1 },
          { x: 4.8, y: 9, w: 0.82, wall: 'v', s: 1 }, { x: 6, y: 0, w: 0.9, wall: 'h', s: 1 }
        ],
        openings: [{ x: 4, y: 0.6, w: 3, wall: 'v' }, { x: 3.7, y: 4.4, w: 1, wall: 'h' }],
        windows: [
          { x: 0.8, y: 0, w: 2.4, wall: 'h' }, { x: 7.4, y: 0, w: 1.8, wall: 'h' }, { x: 10, y: 5, w: 2.4, wall: 'v' },
          { x: 10, y: 8.8, w: 3, wall: 'v' }, { x: 5.6, y: 12.4, w: 3.6, wall: 'h' }, { x: 0.6, y: 12.4, w: 2.4, wall: 'h' },
          { x: 0, y: 7.4, w: 1.6, wall: 'v' }, { x: 0, y: 10.2, w: 1.4, wall: 'v' }, { x: 0, y: 4.8, w: 0.9, wall: 'v' }
        ]
      }
    },
    {
      id: 'h08', no: '08', street: '2/18 Ormiston Lane', suburb: 'Wilston', beds: 2, baths: 1, car: 1, land: null,
      bodyCorp: 1150,
      status: 'sold', price: 'Sold', open: null, agent: 'mk',
      kind: 'Two-level townhouse, end of a row of four', facing: 'Courtyard and living face north.',
      levels: 'Two levels, both shown. Bathroom upstairs, separate toilet downstairs.',
      north: 0,
      plan: {
        caption: 'Ground',
        rooms: [
          ['Living', 0, 0, 6, 4.4], ['Kitchen', 0, 4.4, 3.6, 2.8], ['Ldry', 3.6, 4.4, 2.4, 1.4], ['WC', 3.6, 5.8, 2.4, 1.4],
          ['Garage', 0, 7.2, 3.4, 5.6], ['Stair', 3.4, 7.2, 2.6, 2.8], ['Entry', 3.4, 10, 2.6, 2.8]
        ],
        extras: [['Courtyard', 0, -3, 6, 3]],
        stairs: [[3.4, 7.2, 2.6, 2.8, 'v', true]],
        doors: [
          { x: 3.9, y: 12.8, w: 0.9, wall: 'h', s: -1 }, { x: 3.4, y: 11, w: 0.8, wall: 'v', s: 1 },
          { x: 3.6, y: 6.1, w: 0.7, wall: 'v', s: 1 }, { x: 3.6, y: 4.6, w: 0.7, wall: 'v', s: 1 },
          { x: 1.2, y: 0, w: 0.9, wall: 'h', s: 1 }
        ],
        openings: [{ x: 0.4, y: 4.4, w: 2.8, wall: 'h' }, { x: 3.6, y: 10, w: 2.2, wall: 'h' }, { x: 0.3, y: 12.8, w: 2.8, wall: 'h' }],
        windows: [{ x: 3.2, y: 0, w: 2.2, wall: 'h' }, { x: 0, y: 1, w: 2.4, wall: 'v' }, { x: 0, y: 4.8, w: 1.8, wall: 'v' }],
        upper: {
          caption: 'Upper',
          rooms: [
            ['Bed 1', 0, 0, 4.2, 3.6], ['Robe', 4.2, 0, 1.8, 3.6], ['Bath', 0, 3.6, 3.4, 2.4], ['Landing', 3.4, 3.6, 2.6, 3.6],
            ['Bed 2', 0, 6, 3.4, 4], ['Stair', 3.4, 7.2, 2.6, 2.8]
          ],
          extras: [],
          stairs: [[3.4, 7.2, 2.6, 2.8, 'v', true]],
          doors: [
            { x: 3.5, y: 3.6, w: 0.82, wall: 'h', s: -1 }, { x: 3.4, y: 4.2, w: 0.75, wall: 'v', s: -1 },
            { x: 3.4, y: 6.2, w: 0.82, wall: 'v', s: -1 }, { x: 4.2, y: 0.6, w: 0.7, wall: 'v', s: 1 }
          ],
          openings: [{ x: 3.5, y: 7.2, w: 2.4, wall: 'h' }],
          windows: [{ x: 1, y: 0, w: 2.4, wall: 'h' }, { x: 0.6, y: 10, w: 2.2, wall: 'h' }, { x: 0, y: 6.8, w: 1.8, wall: 'v' }, { x: 0, y: 4.2, w: 1, wall: 'v' }, { x: 3.9, y: 10, w: 1.6, wall: 'h' }]
        }
      }
    }
  ]
};

import type { Train } from "./train.model.ts";
import { trainCollection } from "../train/train.model.ts"
 

const getTrainsData = async () : Promise<Train[]> => {
    const cursor = trainCollection.find();
    return cursor.toArray();
}

export default {
    getTrainsData
}

const fakeTrainData : Train[] =  [
  {
    "_id": "674c1a2f8b3e4a0012a1b001",
    "name": "Suborno Express",
    "number": "701",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "2026-12-05T07:00:00+06:00",
    "arrivalTime": "2026-12-05T12:30:00+06:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 85000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 62,
    "createdAt": "2026-11-20T09:15:00+06:00",
    "updatedAt": "2026-12-01T10:40:00+06:00"
  },
  {
    "_id": "674c1a2f8b3e4a0012a1b002",
    "name": "Parabat Express",
    "number": "709",
    "origin": "Dhaka",
    "destination": "Sylhet",
    "departureTime": "2026-12-06T06:20:00+06:00",
    "arrivalTime": "2026-12-06T13:10:00+06:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 72000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 48,
    "createdAt": "2026-11-21T11:30:00+06:00",
    "updatedAt": "2026-12-01T09:05:00+06:00"
  },
  {
    "_id": "674c1a2f8b3e4a0012a1b003",
    "name": "Silk City Express",
    "number": "753",
    "origin": "Dhaka",
    "destination": "Rajshahi",
    "departureTime": "2026-12-07T14:45:00+06:00",
    "arrivalTime": "2026-12-07T21:30:00+06:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 68000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 100,
    "createdAt": "2026-11-22T08:00:00+06:00",
    "updatedAt": "2026-12-01T08:20:00+06:00"
  }
]
import React from 'react'
import { createStore } from 'redux'
import HookReducer from './HookReducer'

const HookStore = createStore(HookReducer)

export default HookStore
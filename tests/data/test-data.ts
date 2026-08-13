export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
} as const;

export const customer = {
  firstName: 'Christian',
  lastName: 'Reszczynski',
  postalCode: '33601',
} as const;

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    addToCartTestId: 'add-to-cart-sauce-labs-backpack',
    removeTestId: 'remove-sauce-labs-backpack',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    addToCartTestId: 'add-to-cart-sauce-labs-bike-light',
    removeTestId: 'remove-sauce-labs-bike-light',
  },
} as const;

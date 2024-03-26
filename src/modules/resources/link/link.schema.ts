import mongoose from 'mongoose'

export const LinkSchema = new mongoose.Schema(
  {
    ref: {
      type: String,
      required: true,
      unique: true
    },
    callbackUrl: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
)

LinkSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    delete ret._id
    delete ret.__v
  }
})

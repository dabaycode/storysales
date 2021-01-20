import { Calendar } from 'components/calendar'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FormGroup, Input } from 'reactstrap'
import Label from 'reactstrap/lib/Label'

type PropsType = {
  id: string
  label: string
  value: Date
  withTime: boolean
  onChange: (params: { date: Date }) => void
}

export const Datepicker = ({
  id,
  label,
  value,
  onChange,
  withTime
}: PropsType) => {
  const [isVisible, setIsVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const selectRef = useRef<HTMLDivElement>(null)

  const handleOutsideClick = useCallback(({ target }: any) => {
    if (selectRef.current && !selectRef.current.contains(target)) {
      setIsVisible(false)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  })

  const handleOpenClick = useCallback(() => {
    setIsVisible(!isVisible)
  }, [])

  const handleSelect = useCallback(
    (date) => {
      onChange(date)
      setIsVisible(false)
    },
    [onChange]
  )

  console.log(value)

  return (
    <div>
      <div>
        <FormGroup>
          <Label>{label}</Label>
          <div ref={inputRef}>
            <Input
              color="black"
              iconClassName="text-primary"
              iconName="calendar"
              iconPosition="right"
              onClick={handleOpenClick}
              type="text"
              value={value.getDate()}
            />
          </div>
        </FormGroup>
      </div>
      {isVisible && (
        <div>
          <Calendar
            id={id}
            onClick={handleSelect}
            value={value}
            withTime={withTime}
          />
        </div>
      )}
    </div>
  )
}

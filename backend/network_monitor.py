
import psutil
import time


def byte_conversion(upspeed, downspeed):
    # Convert bytes per second into megabits per second.
    # Multiply by 8 because one byte contains 8 bits.
    mbpsu = (upspeed * 8) / 1_000_000
    mbpsd = (downspeed * 8) / 1_000_000

    # Convert bytes per second into kilobits per second.
    kbpsu = (upspeed * 8) / 1_000
    kbpsd = (downspeed * 8) / 1_000

    # FIX 1:
    # Your original return statements ended the function
    # before the dictionary could be created.
    # Instead, save the chosen values in variables.

    # Choose the appropriate upload unit.
    if mbpsu >= 1:
        upload = round(mbpsu, 2)
        upload_unit = "Mbps"
    else:
        upload = round(kbpsu, 2)
        upload_unit = "kbps"

    # FIX 2:
    # Upload and download speeds must be checked separately.
    # One could be in Mbps while the other is in kbps.

    # Choose the appropriate download unit.
    if mbpsd >= 1:
        download = round(mbpsd, 2)
        download_unit = "Mbps"
    else:
        download = round(kbpsd, 2)
        download_unit = "kbps"

    # Store our converted speeds in a dictionary.
    finalcalc = {
        "UPLOAD": upload,
        "UPLOAD_UNIT": upload_unit,
        "DOWNLOAD": download,
        "DOWNLOAD_UNIT": download_unit
    }

    # FIX 3:
    # Return the dictionary AFTER all calculations.
    return finalcalc


def get_network_status():
    # First network snapshot.
    # These counters track total bytes sent and received.
    first = psutil.net_io_counters()
    up1 = first.bytes_sent
    d1 = first.bytes_recv

    # Record the starting time.
    t1 = time.monotonic()

    # Wait one second to measure traffic over time.
    time.sleep(1)

    # Second network snapshot.
    second = psutil.net_io_counters()
    up2 = second.bytes_sent
    d2 = second.bytes_recv

    # Record the ending time.
    t2 = time.monotonic()

    # Calculate elapsed time.
    totaltime = t2 - t1

    # Calculate speeds in BYTES PER SECOND.
    upspeed = (up2 - up1) / totaltime
    downspeed = (d2 - d1) / totaltime

    # FIX 4:
    # Pass our calculated speeds to byte_conversion().
    # That function converts the speeds and returns
    # a dictionary containing the formatted results.
    network_data = byte_conversion(upspeed, downspeed)

    # Add elapsed time to the returned dictionary.
    network_data["TIMEELAPSED"] = round(totaltime, 2)

    # Return the completed dictionary to our caller.
    return network_data


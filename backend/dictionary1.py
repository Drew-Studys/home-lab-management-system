import time
import psutil

def get_system_status():

    cpu = psutil.cpu_percent(interval=1)
    ram = psutil.virtual_memory().percent
    disk = psutil.disk_usage("/").percent
    uptime = time.time() -  psutil.boot_time()
   
    days = int(uptime // 86400)
    hours = int((uptime % 86400) // 3600)
    mins = int((uptime % 3600) // 60)
    seconds = int(uptime % 60) 
   
    temperature = psutil.sensors_temperatures()
    temperature = temperature["cpu_thermal"][0].current 
    temperature = round(temperature, 1)

    status = {
        "CPU": cpu,
        "RAM": ram,
        "DISK": disk,
	"TEMPERATURE": temperature,
	"UPTIME":{
		"DAYS": days,
		"HOURS": hours,
		"MINS": mins,
		"SECS": seconds,
	}
    }

    return status

#system_stats = get_system_status()
#uptime = time.time()
#print(system_stats["CPU"])
##print(get_system_status())

